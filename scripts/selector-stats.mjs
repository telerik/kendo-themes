#!/usr/bin/env node

/* eslint-disable no-console */

/**
 * Lists the slowest selectors of a compiled theme, using the selector statistics
 * that Chromium records (the same data as the DevTools "Enable CSS selector stats" option).
 *
 * The rendered test pages in tests/{component}/ are scaled up (rows are cloned) and their tables
 * are rebuilt, so that rules which restyle many cells show up at the top of the list.
 * The times are only comparable between runs on the same machine. Use --runs=3 or more to get stable values (the minimum of the runs).
 *
 * Requires the compiled theme (npm run sass) and Chromium (npx playwright install chromium).
 *
 * Scanning all pages of a component takes a few minutes. Limit it with "component:filter,filter" (page name filters),
 * and pass several targets to measure a few pages of many components in one run.
 *
 * Usage:
 *   node scripts/selector-stats.mjs [component[:page-filter,page-filter]...] [--theme=meridian] [--top=10] [--rows=10] [--css=path/to/all.css] [--json=path/to/stats.json] [--runs=1]
 *
 * Examples:
 *   node scripts/selector-stats.mjs grid
 *   node scripts/selector-stats.mjs grid:grid-row-span scheduler:scheduler-day dropdownlist:dropdownlist.html
 *   node scripts/selector-stats.mjs grid --theme=default --css=/tmp/before.css
 */

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { chromium } from "playwright";

const REPO_ROOT = resolve(new URL(".", import.meta.url).pathname, "..");
const ORIGIN = "http://selector-stats.local";
const MIME = {
    ".css": "text/css",
    ".js": "text/javascript",
    ".html": "text/html",
    ".svg": "image/svg+xml",
    ".woff2": "font/woff2",
    ".woff": "font/woff",
    ".ttf": "font/ttf",
};

const args = process.argv.slice(2);
const option = (name, fallback) => {
    const found = args.find((arg) => arg.startsWith(`--${name}=`));
    return found ? found.slice(name.length + 3) : fallback;
};
const targets = args.filter((arg) => !arg.startsWith("--")).map((arg) => {
    const [ component, filters = "" ] = arg.split(":");
    return { component, filters: filters.split(",") };
});
if (!targets.length) {
    targets.push({ component: "grid", filters: [ "" ] });
}
const theme = option("theme", "meridian");
const top = Number(option("top", 10));
const cloneCount = Number(option("rows", 10));
const cssOverride = option("css");
const runs = Number(option("runs", 1));
const jsonPath = option("json");

const pages = [];
for (const { component, filters } of targets) {
    const pagesDir = join(REPO_ROOT, "tests", component);
    if (!existsSync(pagesDir)) {
        console.error(`No rendered pages found in ${pagesDir}`);
        process.exit(1);
    }
    for (const file of readdirSync(pagesDir)) {
        if (file.endsWith(".html") && filters.some((filter) => file.includes(filter))) {
            pages.push(`${component}/${file}`);
        }
    }
}

const themeCssPath = cssOverride ? resolve(cssOverride) : join(REPO_ROOT, "packages", theme, "dist", "all.css");
if (!existsSync(themeCssPath)) {
    console.error(`Compiled theme not found: ${themeCssPath}. Run "npm run sass" first.`);
    process.exit(1);
}
const themeCss = readFileSync(themeCssPath, "utf-8");


const browser = await chromium.launch();
const stats = new Map();

const page = await browser.newPage({ reducedMotion: "reduce" });

// Serve the repository files and use the requested theme CSS, whatever theme the page links to
await page.route(`${ORIGIN}/**`, (route) => {
    const path = decodeURIComponent(new URL(route.request().url()).pathname);
    if (/^\/packages\/[^/]+\/dist\/all\.css$/.test(path) && !path.includes("/utils/")) {
        return route.fulfill({ contentType: "text/css", body: themeCss });
    }
    const filePath = join(REPO_ROOT, path);
    if (!filePath.startsWith(REPO_ROOT) || !existsSync(filePath)) {
        return route.fulfill({ status: 404, body: "" });
    }
    return route.fulfill({ contentType: MIME[extname(filePath)] || "application/octet-stream", body: readFileSync(filePath) });
});

// A single trace per run for all pages: starting and stopping it per page is the slowest part
const runStats = [];
for (let run = 0; run < runs; run++) {
await browser.startTracing(page, { categories: [ "disabled-by-default-blink.debug", "blink", "devtools.timeline" ] });

for (const file of pages) {
    await page.goto(`${ORIGIN}/tests/${file}`, { waitUntil: "networkidle" });

    // Let fonts and pending frames finish, so late style recalculations don't leak into the counts
    await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });

    // Scale up the tables and rebuild their rows, so that every rule is matched against many new elements
    await page.evaluate((count) => {
        for (const tbody of document.querySelectorAll("tbody")) {
            const rows = [ ...tbody.children ];
            for (let i = 0; i < count; i++) {
                for (const row of rows) {
                    tbody.appendChild(row.cloneNode(true));
                }
            }
            const html = tbody.innerHTML;
            for (let i = 0; i < 3; i++) {
                tbody.innerHTML = html;
                document.body.offsetHeight;
            }
        }
    }, cloneCount);
}

const trace = JSON.parse((await browser.stopTracing()).toString());
const current = new Map();

for (const event of trace.traceEvents) {
    for (const timing of event.args?.selector_stats?.selector_timings ?? []) {
        const entry = current.get(timing.selector) ?? { us: 0, attempts: 0, matches: 0 };
        entry.us += timing["elapsed (us)"];
        entry.attempts += timing.match_attempts;
        entry.matches += timing.match_count;
        current.set(timing.selector, entry);
    }
}
runStats.push(current);
}

// Chromium sometimes restyles the page once more than needed (extra attempts and time), but never less.
// The minimum of the runs is therefore the stable value.
for (const [ selector, first ] of runStats[0]) {
    const entries = runStats.map((current) => current.get(selector) ?? first);
    stats.set(selector, {
        us: Math.min(...entries.map((entry) => entry.us)),
        attempts: Math.min(...entries.map((entry) => entry.attempts)),
        matches: Math.min(...entries.map((entry) => entry.matches)),
    });
}

await browser.close();

const sorted = [ ...stats.entries() ].sort((a, b) => b[1].us - a[1].us);
const totalUs = sorted.reduce((sum, [ , entry ]) => sum + entry.us, 0);

if (jsonPath) {
    // Input of scripts/selector-stats-report.mjs
    const selectors = sorted.map(([ selector, entry ]) => ({ selector, ...entry }));
    writeFileSync(jsonPath, JSON.stringify({ pages: pages.length, totalUs, selectors }));
}

console.log(`Slowest selectors: ${[ ...new Set(targets.map((target) => target.component)) ].join(", ")} pages (${pages.length}), theme CSS ${themeCssPath.replace(`${REPO_ROOT}/`, "")}`);
console.log(`Total selector time: ${(totalUs / 1000).toFixed(1)} ms\n`);
console.log("      time  attempts  matches  selector");
for (const [ selector, entry ] of sorted.slice(0, top)) {
    console.log(`${(entry.us / 1000).toFixed(1).padStart(7)} ms ${String(entry.attempts).padStart(9)} ${String(entry.matches).padStart(8)}  ${selector}`);
}
