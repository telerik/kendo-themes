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
const plural = (count, one, many) => (count === 1 ? one : many);
const gained = (entry, before) => entry.attempts - (before?.attempts ?? 0);

// The component is the first k-* class of the selector, e.g. ".k-grid .k-table-td" is "grid"
const component = (selector) => selector.match(/\.k-([a-z0-9]+)/)?.[1] ?? "";

worse.sort((a, b) => gained(b, baseBySelector.get(b.selector)) - gained(a, baseBySelector.get(a.selector)));
better.sort((a, b) => gained(b, prBySelector.get(b.selector)) - gained(a, prBySelector.get(a.selector)));

const summaryRows = worse.slice(0, MAX_ROWS).map((entry) => {
    const before = baseBySelector.get(entry.selector);
    return {
        selector: code(entry.selector),
        component: component(entry.selector),
        attempts: before ? `${number(before.attempts)} → ${number(entry.attempts)}` : number(entry.attempts),
        change: before ? percent(before.attempts, entry.attempts) : "New",
        elapsed: before ? `${(before.us / 1000).toFixed(1)} → ${ms(entry.us)}` : ms(entry.us),
    };
});
const showComponent = summaryRows.some((row) => row.component);
const columns = [ "Selector", ...(showComponent ? [ "Component" ] : []), "Match attempts", "Change", "Elapsed time" ];
const rowCells = (row) => [ row.selector, ...(showComponent ? [ row.component || "-" ] : []), row.attempts, row.change, row.elapsed ];

const matchRate = (entry) => `${((entry.matches / entry.attempts) * 100).toFixed(0)}%`;
const detailTable = (entries, other) => [
    "| Selector | Match count | Match rate | Match attempts (develop) | Elapsed time (develop) |",
    "| --- | --- | --- | --- | --- |",
    ...entries.map((entry) => {
        const before = other.get(entry.selector);
        return `| ${code(entry.selector)} | ${number(entry.matches)} | ${matchRate(entry)} | ${before ? number(before.attempts) : "-"} | ${before ? ms(before.us) : "-"} |`;
    }),
];

const lines = [];

if (worse.length) {
    lines.push(`⚠️ **${worse.length} potentially expensive selector ${plural(worse.length, "change", "changes")} detected.**`);
    lines.push("");
    lines.push(`| ${columns.join(" | ")} |`);
    lines.push(`| ${columns.map(() => "---").join(" | ")} |`);
    for (const row of summaryRows) {
        lines.push(`| ${rowCells(row).join(" | ")} |`);
    }
    if (worse.length > MAX_ROWS) {
        lines.push("");
        lines.push(`${worse.length - MAX_ROWS} more not shown.`);
    }
} else {
    lines.push("✅ **No selector regressions detected above the reporting thresholds.**");
}

if (better.length) {
    lines.push("");
    lines.push(`${better.length} expensive ${plural(better.length, "selector", "selectors")} removed or reduced compared to \`develop\`.`);
}

lines.push("");
lines.push(`${pr.pages} test pages · Chromium · Meridian theme · Compared to \`develop\``);

if (worse.length) {
    lines.push("");
    lines.push("<details><summary>Selector details</summary>");
    lines.push("");
    lines.push(...detailTable(worse, baseBySelector));
    lines.push("</details>");
}

if (better.length) {
    lines.push("");
    lines.push("<details><summary>Improvements</summary>");
    lines.push("");
    lines.push("| Selector | Match attempts (develop) | Match attempts | Elapsed time (develop) |");
    lines.push("| --- | --- | --- | --- |");
    for (const entry of better) {
        const now = prBySelector.get(entry.selector);
        lines.push(`| ${code(entry.selector)} | ${number(entry.attempts)} | ${now ? number(now.attempts) : "Removed"} | ${ms(entry.us)} |`);
    }
    lines.push("</details>");
}

lines.push("");
lines.push(`<details><summary>Benchmark details</summary>

- **Pages:** ${pr.pages} rendered test pages of the Grid, TreeList, Scheduler, Gantt, PivotGrid and Spreadsheet, with table rows cloned to simulate large data, in Chromium (Meridian theme).
- **Method:** Chromium's CSS selector statistics (the DevTools selector stats). Each side is measured 3 times and the lowest value is kept.
- **Match attempts:** how many times the browser tested the selector against an element. Independent of runner speed.
- **Match count:** how many of the attempts matched.
- **Elapsed time:** time spent on the selector. Varies between CI runners; informational.
- **Reporting thresholds:** at least ${number(MIN_ATTEMPTS)} match attempts and ${MIN_MS} ms, and either a new selector or ${MIN_INCREASE * 100}% more match attempts than on \`develop\`.
- **Aggregate timing (informational):** ${ms(pr.totalUs)} for all selectors in this PR, ${ms(base.totalUs)} on \`develop\` (${percent(base.totalUs, pr.totalUs)}). This is sensitive to runner variability and is not used for the result.
</details>`);

console.log(lines.join("\n"));
