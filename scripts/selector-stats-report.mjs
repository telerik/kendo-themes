#!/usr/bin/env node

/* eslint-disable no-console */

/**
 * Compares two selector statistics files (written by scripts/selector-stats.mjs --json) and prints a Markdown report.
 * Selectors are compared by how many elements the browser tested them against (match attempts), which does not depend
 * on the speed of the machine. The time only filters out selectors that are cheap anyway.
 *
 * Each argument is a comma-separated list of runs of one side. The lowest value of the runs is used,
 * because a run can only be slowed down (an extra restyle, a busy runner), never made faster than it is.
 *
 * Usage:
 *   node scripts/selector-stats-report.mjs base-1.json,base-2.json,base-3.json pr-1.json,pr-2.json,pr-3.json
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

const load = (paths) => {
    const runs = paths.split(",").map((path) => JSON.parse(readFileSync(path, "utf-8")));
    const merged = new Map();
    for (const run of runs) {
        for (const entry of run.selectors) {
            const best = merged.get(entry.selector);
            merged.set(entry.selector, best ? { selector: entry.selector, us: Math.min(best.us, entry.us), attempts: Math.min(best.attempts, entry.attempts), matches: Math.min(best.matches, entry.matches) } : entry);
        }
    }
    const selectors = [ ...merged.values() ].sort((a, b) => b.us - a.us);
    return { pages: runs[0].pages, totalUs: Math.min(...runs.map((run) => run.totalUs)), selectors };
};

const base = load(basePath);
const pr = load(prPath);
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
const plural = (count, one, many) => (count === 1 ? one : many);
const gained = (entry, before) => entry.attempts - (before?.attempts ?? 0);

// The component is the first k-* class of the selector, e.g. ".k-grid .k-table-td" is "grid"
const component = (selector) => selector.match(/\.k-([a-z0-9]+)/)?.[1] ?? "";

worse.sort((a, b) => gained(b, baseBySelector.get(b.selector)) - gained(a, baseBySelector.get(a.selector)));
better.sort((a, b) => gained(b, prBySelector.get(b.selector)) - gained(a, prBySelector.get(a.selector)));

// Not a new threshold: the overall increase uses the same limit as the individual selectors
const overallIncreased = pr.totalUs > base.totalUs * (1 + MIN_INCREASE);

const change = (from, to, unit) => {
    const format = unit === "ms" ? (value) => `${(value / 1000).toFixed(1)} ms` : number;
    return from === undefined ? `— → ${format(to)}` : `${format(from)} → ${format(to)} (${percent(from, to)})`;
};

const summary = `${pr.pages} test pages · Chromium · Meridian theme · Compared to \`develop\``;
const totals = [
    "| Metric | Develop | PR | Change |",
    "| --- | --- | --- | --- |",
    `| Total selector time | ${ms(base.totalUs)} | ${ms(pr.totalUs)} | ${percent(base.totalUs, pr.totalUs)} |`,
];

const lines = [];

if (worse.length) {
    lines.push(`❌ **${worse.length} potentially expensive selector ${plural(worse.length, "change", "changes")} detected.**`);
    lines.push("");
    lines.push(summary);
    lines.push("");
    lines.push("| Selector | Match attempts | Elapsed time |");
    lines.push("| --- | --- | --- |");
    for (const entry of worse.slice(0, MAX_ROWS)) {
        const before = baseBySelector.get(entry.selector);
        const badge = before ? "" : " `New`";
        lines.push(`| ${code(entry.selector)}${badge} | ${change(before?.attempts, entry.attempts)} | ${change(before?.us, entry.us, "ms")} |`);
    }
    if (worse.length > MAX_ROWS) {
        lines.push("");
        lines.push(`${worse.length - MAX_ROWS} more not shown.`);
    }
    lines.push("");
    lines.push("Consider reviewing these selectors, particularly on components with large numbers of DOM elements.");
} else if (overallIncreased) {
    lines.push("⚠️ **Overall selector time increased, but no individual selector exceeded the thresholds.**");
    lines.push("");
    lines.push(summary);
    lines.push("");
    lines.push(...totals);
    lines.push("");
    lines.push("The increase may be within normal variance between CI runs.");
} else {
    lines.push("✅ **No significant selector regressions detected.**");
    lines.push("");
    lines.push(summary);
    lines.push("");
    lines.push(...totals);
    lines.push("");
    lines.push("All selectors are within the configured regression thresholds.");
}

if (better.length) {
    lines.push("");
    lines.push(`${better.length} expensive ${plural(better.length, "selector was", "selectors were")} removed or reduced compared to \`develop\`.`);
}

const dash = "—";
const comparison = (rows) => [
    "| Metric | Develop | PR | Change |",
    "| --- | --- | --- | --- |",
    ...rows.map(([ metric, from, to, format ]) => `| ${metric} | ${from === undefined ? dash : format(from)} | ${format(to)} | ${from === undefined || from === 0 ? dash : percent(from, to)} |`),
];

if (worse.length) {
    lines.push("");
    lines.push("<details><summary>Selector details</summary>");
    for (const entry of worse.slice(0, MAX_ROWS)) {
        const before = baseBySelector.get(entry.selector);
        lines.push("");
        lines.push(`${code(entry.selector)}`);
        lines.push("");
        lines.push(`${before ? "Existing" : "New"} · Component: ${component(entry.selector) || dash}`);
        lines.push("");
        lines.push(...comparison([
            [ "Match attempts", before?.attempts, entry.attempts, number ],
            [ "Match count", before?.matches, entry.matches, number ],
            [ "Match rate", before && before.attempts ? (before.matches / before.attempts) * 100 : undefined, (entry.matches / entry.attempts) * 100, (value) => `${value.toFixed(1)}%` ],
            [ "Elapsed time", before?.us, entry.us, ms ],
        ]));
    }
    lines.push("</details>");
}

if (better.length) {
    lines.push("");
    lines.push("<details><summary>Improvements</summary>");
    lines.push("");
    lines.push("| Selector | Match attempts | Elapsed time |");
    lines.push("| --- | --- | --- |");
    for (const entry of better) {
        const now = prBySelector.get(entry.selector);
        lines.push(`| ${code(entry.selector)} | ${now ? change(entry.attempts, now.attempts) : `${number(entry.attempts)} → removed`} | ${now ? change(entry.us, now.us, "ms") : `${ms(entry.us)} → removed`} |`);
    }
    lines.push("</details>");
}

const sum = (stats, key) => stats.selectors.reduce((total, entry) => total + entry[key], 0);

lines.push("");
lines.push("<details><summary>Benchmark details</summary>");
lines.push("");
lines.push("**Overall performance**");
lines.push("");
lines.push(...comparison([
    [ "Total selector time", base.totalUs, pr.totalUs, ms ],
    [ "Total match attempts", sum(base, "attempts"), sum(pr, "attempts"), number ],
]));
lines.push("");
lines.push("**Test environment**");
lines.push("");
lines.push("| | |");
lines.push("| --- | --- |");
lines.push("| Browser | Chromium |");
lines.push("| Theme | Meridian |");
lines.push("| Baseline | `develop` |");
lines.push("| Tested components | Grid, TreeList, Scheduler, Gantt, PivotGrid, Spreadsheet |");
lines.push(`| Test pages | ${pr.pages} (table rows cloned to simulate large data) |`);
lines.push("| Runs | 3 per side |");
lines.push("| Aggregation | Lowest value of the runs, per selector |");
lines.push("");
lines.push("**Reporting criteria**");
lines.push("");
lines.push("A selector is reported when all of these apply:");
lines.push("");
lines.push(`- At least ${number(MIN_ATTEMPTS)} match attempts`);
lines.push(`- At least ${MIN_MS} ms elapsed time`);
lines.push(`- New, or ${MIN_INCREASE * 100}% more match attempts than on \`develop\``);
lines.push("");
lines.push(`Total selector time is reported as increased when it grows by more than ${MIN_INCREASE * 100}%. It is informational only.`);
lines.push("");
lines.push("**Metric definitions**");
lines.push("");
lines.push("| Metric | Definition |");
lines.push("| --- | --- |");
lines.push("| Match attempts | Times the browser tested the selector against an element. |");
lines.push("| Match count | Attempts where the selector matched. |");
lines.push("| Match rate | Match count divided by match attempts. |");
lines.push("| Elapsed time | Time the browser spent on the selector; varies between CI runners. |");
lines.push("</details>");

console.log(lines.join("\n"));
