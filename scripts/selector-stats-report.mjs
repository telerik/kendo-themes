#!/usr/bin/env node

/* eslint-disable no-console */

/**
 * Compares two selector statistics files (written by scripts/selector-stats.mjs --json) and prints a Markdown report.
 * Selectors are compared by how many elements the browser tested them against (match attempts), which does not depend
 * on the speed of the machine. The time only filters out selectors that are cheap anyway.
 *
 * Usage:
 *   node scripts/selector-stats-report.mjs base.json pr.json
 */

import { readFileSync } from "node:fs";

const MIN_ATTEMPTS = 5000;
const MIN_INCREASE = 0.25;
const MIN_MS = 2;
const MAX_ROWS = 8;

const [ basePath, prPath ] = process.argv.slice(2);
if (!basePath || !prPath) {
    console.error("Usage: node scripts/selector-stats-report.mjs base.json pr.json");
    process.exit(1);
}

const base = JSON.parse(readFileSync(basePath, "utf-8"));
const pr = JSON.parse(readFileSync(prPath, "utf-8"));
const bySelector = (stats) => new Map(stats.selectors.map((entry) => [ entry.selector, entry ]));
const baseBySelector = bySelector(base);
const prBySelector = bySelector(pr);

const ms = (us) => `${(us / 1000).toFixed(1)} ms`;
const code = (selector) => `\`${selector.replace(/`/g, "'").replace(/\|/g, "\\|")}\``;
const percent = (from, to) => `${to >= from ? "+" : "-"}${Math.abs(((to - from) / from) * 100).toFixed(0)}%`;

// A selector is costly when it is tested against many elements and takes a noticeable time
const costly = (entry) => entry.attempts >= MIN_ATTEMPTS && entry.us / 1000 >= MIN_MS;
const grew = (entry, before) => !before || entry.attempts > before.attempts * (1 + MIN_INCREASE);

const worse = pr.selectors
    .filter((entry) => costly(entry) && grew(entry, baseBySelector.get(entry.selector)))
    .sort((a, b) => b.us - a.us);
const better = base.selectors
    .filter((entry) => costly(entry) && grew(entry, prBySelector.get(entry.selector)))
    .sort((a, b) => b.us - a.us);

const row = (entry, before) => `| ${code(entry.selector)} | ${entry.attempts.toLocaleString("en-US")} | ${entry.matches.toLocaleString("en-US")} | ${ms(entry.us)}${before ? ` (${percent(before.us, entry.us)})` : ""} |`;
const table = (entries, getBefore) => [
    "| Selector | Elements checked | Matched | Time |",
    "|----------|------------------|---------|------|",
    ...entries.slice(0, MAX_ROWS).map((entry) => row(entry, getBefore(entry))),
    ...(entries.length > MAX_ROWS ? [ `| _and ${entries.length - MAX_ROWS} more_ | | | |` ] : []),
];

const lines = [];

if (worse.length) {
    lines.push(`⚠️ **${worse.length} selector${worse.length > 1 ? "s are" : " is"} more expensive than on develop.** The browser checks ${worse.length > 1 ? "them" : "it"} against many elements on every style update.`);
    lines.push("");
    lines.push(...table(worse, (entry) => baseBySelector.get(entry.selector)));
    // Same rows, same order as above, so the hint maps to the selector
    if (worse.some((entry) => /:has\([^)]*\)\s*[>+~ ]/.test(entry.selector))) {
        lines.push("");
        lines.push("💡 A `:has()` followed by a combinator restyles the descendants whenever the DOM changes. Set a custom property on the `:has()` element and read it in the descendants instead.");
    }
} else {
    lines.push("✅ **No selector became more expensive than on develop.**");
}

if (better.length) {
    lines.push("");
    lines.push(`🟢 **${better.length} expensive selector${better.length > 1 ? "s were" : " was"} removed or made cheaper:**`);
    lines.push("");
    lines.push(...table(better, () => null));
}

lines.push("");
lines.push(`Total selector time: ${ms(pr.totalUs)} (develop ${ms(base.totalUs)}, ${percent(base.totalUs, pr.totalUs)}) on ${pr.pages} Grid, TreeList, Scheduler, Gantt, PivotGrid and Spreadsheet pages in Chromium (Meridian).`);
lines.push("");
lines.push(`<details><summary>How to read this</summary>

"Elements checked" is how many times the browser tested the selector against an element, summed over the pages and the style updates. It does not depend on the speed of the runner, so it is the stable signal. "Matched" is how many of those checks succeeded; a selector that checks thousands of elements and matches few is mostly wasted work. Time is the minimum of 3 runs and still varies between runners.

A selector is listed when it is checked at least ${MIN_ATTEMPTS.toLocaleString("en-US")} times, takes at least ${MIN_MS} ms, and is new or checked ${MIN_INCREASE * 100}% more than on develop.
</details>`);

console.log(lines.join("\n"));
