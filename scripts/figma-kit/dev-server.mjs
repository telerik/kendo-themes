import { execFile } from 'node:child_process';
import { createHash, timingSafeEqual } from 'node:crypto';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { SNAPSHOT_CHANGED, sourceRevision } from './revision.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const out = resolve(root, 'out');
const prefix = '/__autokit/';
const run = promisify(execFile);

export function reportFilename(ids) {
    const name = `${ids.join('-')}.md`;
    return Buffer.byteLength(name) <= 255 ? name : `selection-${createHash('sha256').update(ids.join(',')).digest('hex')}.md`;
}

class PrepareTimeoutError extends Error {}

function respond(res, status, body) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(body));
}

async function readBody(req, limit) {
    const chunks = [];
    let bytes = 0;
    for await (const chunk of req.iterator({ destroyOnReturn: false })) {
        bytes += chunk.length;
        if (bytes > limit) {
            req.resume();
            return null;
        }
        chunks.push(chunk);
    }
    return Buffer.concat(chunks).toString('utf8');
}

async function authorized(token) {
    if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) {
        return false;
    }
    try {
        const key = await readFile(resolve(out, 'dev-key.txt'), 'utf8');
        return /^[a-f0-9]{64}$/.test(key) && timingSafeEqual(Buffer.from(key), Buffer.from(token));
    } catch (error) {
        if (error.code === 'ENOENT') {
            return false;
        }
        throw error;
    }
}

async function inspect(req, res, server) {
    const body = await readBody(req, 32 * 1024 * 1024);
    if (body === null) {
        return respond(res, 413, { error: 'Capture exceeds 32 MB. Select a smaller region or variant.' });
    }
    const end = body.indexOf('\n');
    if (end !== 64 || !await authorized(body.slice(0, end))) {
        return respond(res, 403, { error: 'AutoKit key mismatch. Run npm run figma:pilot and reopen Inspector.' });
    }
    let capture;
    try {
        capture = JSON.parse(body.slice(end + 1));
    } catch (error) {
        if (!(error instanceof SyntaxError)) {
            throw error;
        }
        return respond(res, 400, { error: 'Invalid Inspector capture JSON.' });
    }
    const { dump, png } = capture ?? {};
    if (!Array.isArray(dump?.nodes) || dump.nodes.length !== 1 || typeof dump.nodes[0]?.id !== 'string'
        || typeof png !== 'string' || Buffer.from(png.slice(0, 12), 'base64').subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
        return respond(res, 400, { error: 'An Inspector capture must contain one layer dump and its PNG.' });
    }
    const captures = resolve(out, 'inspect');
    await mkdir(captures, { recursive: true });
    const dir = await mkdtemp(resolve(captures, 'capture-'));
    try {
        await writeFile(resolve(dir, 'layer.png'), Buffer.from(png, 'base64'));
        await writeFile(resolve(dir, 'layer.json'), JSON.stringify(dump, null, 2));
    } catch (error) {
        await rm(dir, { recursive: true });
        throw error;
    }
    const path = `scripts/figma-kit/out/inspect/${basename(dir)}`;
    server.config.logger.info(`AutoKit Inspector saved ${path}`);
    return respond(res, 200, { path });
}

async function prepare(server, { ids, origin, output }, res) {
    const deadline = Date.now() + 600_000;
    while (!res.destroyed && Date.now() < deadline) {
        const revision = await sourceRevision();
        // A just-saved file may not have reached Vite's normal watcher yet.
        server.moduleGraph.invalidateAll();
        try {
            const job = run(process.execPath, [ resolve(root, 'prepare.mjs'), ids.join(','), origin, output, revision ], { timeout: Math.max(1, deadline - Date.now()) });
            job.child.stdout.on('data', (data) => server.config.logger.info(data.toString().trimEnd()));
            await job;
            return JSON.parse(await readFile(output, 'utf8'));
        } catch (error) {
            if (error.killed && error.signal === 'SIGTERM' && Date.now() >= deadline) {
                throw new PrepareTimeoutError('AutoKit took too long to prepare this selection. Try rebuilding fewer pages at once.', { cause: error });
            }
            if (error.code !== SNAPSHOT_CHANGED) {
                throw error;
            }
        }
    }
    throw new Error('AutoKit could not capture a stable devkit snapshot before the request ended.');
}

export function autoKitPlugin() {
    let active = false;
    return {
        name: 'devkit-autokit',
        apply: 'serve',
        configureServer(server) {
            server.middlewares.use(async (req, res, next) => {
                if (!req.url?.startsWith(prefix)) {
                    return next();
                }
                const address = server.httpServer?.address();
                const host = address && `localhost:${address.port}`;
                const remote = req.socket.remoteAddress;
                if (!host || req.headers.host !== host || ![ '127.0.0.1', '::1', '::ffff:127.0.0.1' ].includes(remote)) {
                    return respond(res, 403, { error: 'AutoKit is only available on the local devkit.' });
                }
                res.setHeader('Access-Control-Allow-Origin', '*');
                res.setHeader('Cache-Control', 'no-store');
                if (req.method !== 'POST') {
                    return respond(res, 405, { error: 'Use POST for AutoKit requests.' });
                }
                try {
                    const origin = `http://${host}`;
                    const url = new URL(req.url, origin);
                    if (req.headers['content-type']?.split(';')[0] !== 'text/plain') {
                        return respond(res, 415, { error: 'AutoKit expects text/plain requests.' });
                    }
                    if (url.pathname === `${prefix}inspect`) {
                        return await inspect(req, res, server);
                    }
                    if (!await authorized(await readBody(req, 64))) {
                        return respond(res, 403, { error: 'AutoKit development key mismatch. Run npm run figma:pilot to reinstall the local plugin.' });
                    }
                    if (url.pathname !== `${prefix}build`) {
                        return respond(res, 404, { error: 'Unknown AutoKit request.' });
                    }
                    const { pilots } = JSON.parse(await readFile(resolve(root, 'pilots.json'), 'utf8'));
                    const requested = url.searchParams.get('components')?.split(',') ?? [];
                    const ids = pilots.filter(({ id }) => requested.includes(id)).map(({ id }) => id);
                    if (!ids.length || ids.length !== requested.length) {
                        return respond(res, 400, { error: 'Select one or more distinct AutoKit components.' });
                    }
                    if (active) {
                        return respond(res, 409, { error: 'AutoKit is preparing another import. Try again when it finishes.' });
                    }
                    active = true;
                    let scratch;
                    try {
                        await mkdir(out, { recursive: true });
                        scratch = await mkdtemp(resolve(out, 'build-'));
                        const { kit, report } = await prepare(server, { ids, origin, output: resolve(scratch, 'result.json') }, res);
                        await writeFile(resolve(out, reportFilename(ids)), report);
                        return respond(res, 200, { kit });
                    } finally {
                        active = false;
                        if (scratch) {
                            await rm(scratch, { recursive: true });
                        }
                    }
                } catch (error) {
                    const cause = error.cause ?? error;
                    const termination = cause.signal ? `\nPreparation terminated with ${cause.signal}.` : '';
                    server.config.logger.error(`${error.message}${termination}`);
                    if (!res.headersSent && !res.destroyed) {
                        return respond(res, 500, { error: error instanceof PrepareTimeoutError
                            ? error.message : 'AutoKit request failed. See the devkit terminal for details.' });
                    }
                    return undefined;
                }
            });
        },
    };
}
