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

const number = (value) => value.toLocaleString("en-US");
const table = (entries) => [
    "| Selector | Elements tested | Elements matched | Browser time |",
    "|----------|-----------------|------------------|--------------|",
    ...entries.slice(0, MAX_ROWS).map((entry) => `| ${code(entry.selector)} | ${number(entry.attempts)} | ${number(entry.matches)} | ${ms(entry.us)} |`),
    ...(entries.length > MAX_ROWS ? [ `| _and ${entries.length - MAX_ROWS} more_ | | | |` ] : []),
];
const plural = (count, one, many) => (count === 1 ? one : many);

const lines = [];

lines.push("_Some CSS selectors, like `:has()`, are expensive: the browser tests them against every element each time the page changes, which makes pages with many rows slow. This report loads large pages (Grid, TreeList, Scheduler, Gantt, PivotGrid, Spreadsheet) in Chromium with the Meridian theme and lists the selectors that this PR makes more expensive than on develop._");
lines.push("");

if (worse.length) {
    lines.push(`⚠️ **This PR adds ${worse.length} costly ${plural(worse.length, "selector", "selectors")}.** ${plural(worse.length, "It is", "They are")} tested against thousands of elements and ${plural(worse.length, "takes", "take")} noticeable browser time. Consider a cheaper selector.`);
    lines.push("");
    lines.push(...table(worse));
} else {
    lines.push("✅ **No costly selectors added.** Nothing in this PR makes the browser's style calculation noticeably slower on these pages.");
}

if (better.length) {
    lines.push("");
    lines.push(`🟢 **This PR removes ${better.length} costly ${plural(better.length, "selector", "selectors")} that develop has:**`);
    lines.push("");
    lines.push(...table(better));
}

lines.push("");
lines.push(`<details><summary>How to read this</summary>

- **Elements tested**: how many times the browser checked the selector against an element while rendering the pages. It does not depend on the speed of the machine, so it is the reliable number.
- **Elements matched**: how many of those checks succeeded. Many tests with few matches is wasted work.
- **Browser time**: time spent on the selector (the lowest of 3 runs). It varies between CI runners, so use it only as a hint.

A selector is listed when it is tested at least ${number(MIN_ATTEMPTS)} times, takes at least ${MIN_MS} ms, and is new or tested ${MIN_INCREASE * 100}% more than on develop.

Total time for all selectors on ${pr.pages} pages: ${ms(pr.totalUs)} (develop ${ms(base.totalUs)}, ${percent(base.totalUs, pr.totalUs)}).
</details>`);

console.log(lines.join("\n"));
