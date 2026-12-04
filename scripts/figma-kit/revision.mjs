import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { glob } from 'glob';

const repo = fileURLToPath(new URL('../..', import.meta.url));
const inputs = [
    'package.json',
    'package-lock.json',
    'packages/html/{assets,devkit,figma,src}/**/*',
    'packages/{core,meridian,utils}/scss/**/*',
    'scripts/figma-kit/engine/**/*',
    'scripts/figma-kit/{prepare.mjs,revision.mjs,pilots.json}',
];

export async function sourceRevision(cwd = repo) {
    for (;;) {
        const files = await glob(inputs, { cwd, nodir: true, posix: true });
        const revision = createHash('sha256');
        try {
            for (const file of files.sort()) {
                const digest = createHash('sha256').update(await readFile(resolve(cwd, file))).digest();
                revision.update(file).update('\0').update(digest);
            }
            return revision.digest('hex');
        } catch (error) {
            if (error.code !== 'ENOENT') {
                throw error;
            }
            // A save or rename can remove a path after glob has enumerated it.
        }
    }
}

export const SNAPSHOT_CHANGED = 75;
