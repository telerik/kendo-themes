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

if (worse.length) {
    const components = new Map();
    for (const entry of worse) {
        const name = component(entry.selector) || "other";
        components.set(name, (components.get(name) ?? 0) + 1);
    }
    lines.push("");
    lines.push("<details><summary>Selector details</summary>");
    lines.push("");
    lines.push("| Selector | Match count | Match rate |");
    lines.push("| --- | --- | --- |");
    for (const entry of worse) {
        lines.push(`| ${code(entry.selector)} | ${number(entry.matches)} | ${((entry.matches / entry.attempts) * 100).toFixed(0)}% |`);
    }
    lines.push("</details>");
    lines.push("");
    lines.push(`<details><summary>Affected components (${components.size})</summary>`);
    lines.push("");
    for (const [ name, count ] of components) {
        lines.push(`- \`${name}\`: ${count} ${plural(count, "selector", "selectors")}`);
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

lines.push("");
lines.push(`<details><summary>Benchmark details</summary>

- **Pages:** ${pr.pages} rendered test pages of the Grid, TreeList, Scheduler, Gantt, PivotGrid and Spreadsheet, with table rows cloned to simulate large data, in Chromium (Meridian theme).
- **Method:** Chromium's CSS selector statistics (as in DevTools). Each side is measured 3 times and the lowest value is kept.
- **Match attempts:** how many times the browser tested the selector against an element. Independent of runner speed.
- **Match count:** how many of the attempts matched.
- **Elapsed time:** time spent on the selector. Varies between CI runners; informational.
- **Reporting thresholds:** at least ${number(MIN_ATTEMPTS)} match attempts and ${MIN_MS} ms, and either a new selector or ${MIN_INCREASE * 100}% more match attempts than on \`develop\`.
- **Total selector time:** informational, as it is sensitive to runner variability. It is reported as increased when it grows by more than ${MIN_INCREASE * 100}%.
</details>`);

console.log(lines.join("\n"));
