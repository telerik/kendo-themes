#!/usr/bin/env node

/* eslint-disable no-console */

/**
 * Compares two selector statistics files (written by scripts/selector-stats.mjs --json) and prints a Markdown report.
 * The times of a CI runner are noisy, so only selectors that are both slow and clearly slower than the base are flagged.
 *
 * Usage:
 *   node scripts/selector-stats-report.mjs base.json pr.json
 */

import { readFileSync } from "node:fs";

const MIN_MS = 5;
const MIN_INCREASE = 0.5;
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
    .filter((entry) => entry.us / 1000 >= MIN_MS && (!entry.base || entry.us > entry.base.us * (1 + MIN_INCREASE)))
    .sort((a, b) => b.us - a.us);

const lines = [];

lines.push(`**Total selector time:** ${ms(pr.totalUs)} (develop ${ms(base.totalUs)}, ${percent(base.totalUs, pr.totalUs)}) on ${pr.pages} pages`);
lines.push("");

if (flagged.length) {
    lines.push(`⚠️ Selectors that are at least ${MIN_MS} ms and ${MIN_INCREASE * 100}% slower than on develop, or new:`);
    lines.push("");
    lines.push("| Selector | develop | PR | Match attempts |");
    lines.push("|----------|---------|----|----------------|");
    for (const entry of flagged.slice(0, 10)) {
        lines.push(`| ${code(entry.selector)} | ${entry.base ? ms(entry.base.us) : "-"} | ${ms(entry.us)} (${percent(entry.base?.us ?? 0, entry.us)}) | ${entry.attempts} |`);
    }
} else {
    lines.push("✅ No selector is clearly slower than on develop.");
}

lines.push("");
lines.push("<details><summary>Slowest selectors in this PR</summary>");
lines.push("");
lines.push("| Selector | develop | PR | Match attempts |");
lines.push("|----------|---------|----|----------------|");
for (const entry of pr.selectors.slice(0, TOP)) {
    const before = baseBySelector.get(entry.selector);
    lines.push(`| ${code(entry.selector)} | ${before ? ms(before.us) : "-"} | ${ms(entry.us)} | ${entry.attempts} |`);
}
lines.push("");
lines.push("Measured in Chromium on a few pages of the Grid, TreeList, Scheduler, Gantt, PivotGrid and Spreadsheet (Meridian theme). Times are noisy; compare the match attempts for a stable signal.");
lines.push("</details>");

console.log(lines.join("\n"));
