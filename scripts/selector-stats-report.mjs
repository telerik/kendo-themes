#!/usr/bin/env node

/* eslint-disable no-console */

/**
 * Compares two selector statistics files (written by scripts/selector-stats.mjs --json) and prints a Markdown report.
 * The times of a CI runner are noisy, so selectors are flagged by their match attempts (how many elements the browser
 * tested them against), which do not depend on the speed of the machine. The time only filters out selectors that are cheap anyway.
 *
 * Usage:
 *   node scripts/selector-stats-report.mjs base.json pr.json
 */

import { readFileSync } from "node:fs";

const MIN_ATTEMPTS = 5000;
const MIN_INCREASE = 0.25;
const MIN_MS = 2;
const TOP = 5;

const [ basePath, prPath ] = process.argv.slice(2);
if (!basePath || !prPath) {
    console.error("Usage: node scripts/selector-stats-report.mjs base.json pr.json");
    process.exit(1);
}

const base = JSON.parse(readFileSync(basePath, "utf-8"));
const pr = JSON.parse(readFileSync(prPath, "utf-8"));
const baseBySelector = new Map(base.selectors.map((entry) => [ entry.selector, entry ]));

const ms = (us) => `${(us / 1000).toFixed(1)} ms`;
const code = (selector) => `\`${selector.replace(/`/g, "'").replace(/\|/g, "\\|")}\``;
const percent = (from, to) => (from > 0 ? `${to >= from ? "+" : ""}${(((to - from) / from) * 100).toFixed(0)}%` : "new");

const flagged = pr.selectors
    .map((entry) => ({ ...entry, base: baseBySelector.get(entry.selector) }))
    .filter((entry) => entry.attempts >= MIN_ATTEMPTS && entry.us / 1000 >= MIN_MS && (!entry.base || entry.attempts > entry.base.attempts * (1 + MIN_INCREASE)))
    .sort((a, b) => b.us - a.us);

const lines = [];

lines.push(`**Total selector time:** ${ms(pr.totalUs)} (develop ${ms(base.totalUs)}, ${percent(base.totalUs, pr.totalUs)}) on ${pr.pages} pages`);
lines.push("");

if (flagged.length) {
    lines.push(`⚠️ Selectors matched against at least ${MIN_ATTEMPTS} elements, and ${MIN_INCREASE * 100}% more than on develop, or new:`);
    lines.push("");
    lines.push("| Selector | Match attempts (develop) | Match attempts (PR) | Time (develop) | Time (PR) |");
    lines.push("|----------|--------------------------|---------------------|----------------|-----------|");
    for (const entry of flagged.slice(0, 10)) {
        lines.push(`| ${code(entry.selector)} | ${entry.base?.attempts ?? "-"} | ${entry.attempts} (${percent(entry.base?.attempts ?? 0, entry.attempts)}) | ${entry.base ? ms(entry.base.us) : "-"} | ${ms(entry.us)} |`);
    }
} else {
    lines.push("✅ No selector is matched against clearly more elements than on develop.");
}

lines.push("");
lines.push("<details><summary>Slowest selectors in this PR</summary>");
lines.push("");
lines.push("| Selector | Time (develop) | Time (PR) | Match attempts (develop) | Match attempts (PR) |");
lines.push("|----------|----------------|-----------|--------------------------|---------------------|");
for (const entry of pr.selectors.slice(0, TOP)) {
    const before = baseBySelector.get(entry.selector);
    lines.push(`| ${code(entry.selector)} | ${before ? ms(before.us) : "-"} | ${ms(entry.us)} | ${before?.attempts ?? "-"} | ${entry.attempts} |`);
}
lines.push("");
lines.push("Measured in Chromium on a few pages of the Grid, TreeList, Scheduler, Gantt, PivotGrid and Spreadsheet (Meridian theme). Selectors are flagged by match attempts, which do not depend on the runner speed; times are the minimum of 3 runs and still vary.");
lines.push("</details>");

console.log(lines.join("\n"));
