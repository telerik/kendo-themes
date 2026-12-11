import { reduce, type Collection } from '../runtime/reduce';
import { FOCUSABLE } from '../runtime/focusable';
import { initialState, type Behavior, type Cell, type Modifiers, type Rule, type Trigger } from '../runtime/types';
import type { FeatureRow, ProseRow } from '../runtime/specProse';

/**
 * Neutral behavior scenarios (RFC-0001 §8): rules × a fixture → "given / when / then" steps any suite can replay.
 *
 * - Locations are `{ row, col }` indexes into `locate.rows` / `locate.cells` inside `locate.root`, as the spec renders
 *   the fixture. A suite whose DOM differs fails to locate them: that is a rendering divergence, not a test bug.
 * - Expected outcomes come from the reference reducer (`reduce`), so scenarios and the reference runtime agree.
 * - Intents stay opaque: `then.raise` names the intent; suites map it to their own event (or skip it).
 * - A rule the fixture cannot exercise is listed in `uncovered` with the reason; nothing is silently dropped.
 * - Features (RFC D14): a scenario lists the features it `requires`; it runs with those on and the rest at their
 *   spec default (`features`). Suites map the neutral names to their own options and compare defaults.
 */

export type Loc = { row: number; col?: number; inner?: boolean; label: string };
export type KeyStroke = { key: string } & Modifiers;

export type Scenario = {
    id: string;
    layer: string;
    source: { tag: 'keyboard' | 'ux'; ref: string; text: string; line?: number };
    /** features that must be on (others stay at their spec default) */
    requires: string[];
    given: { focus?: Loc };
    when: { key: KeyStroke } | { click: Loc & Modifiers } | { intent: string; from: Loc };
    then: { focus?: Loc; selected?: Loc[]; raise?: string };
};

export type Uncovered = { ref: string; layer: string; trigger: string; reason: string };

export type ScenarioFile = {
    version: 1;
    component: string;
    fixture: string;
    /** spec file the rules cite, relative to kendo-themes/packages/html/src */
    spec: string;
    /** the spec's `@feature` rows: name -> default + description */
    features: Record<string, { default: boolean; text: string; line: number }>;
    locate: {
        root: string;
        rows: string;
        cells?: string;
        /** `inner: true` locations resolve to the first match inside the cell */
        focusable: string;
        /** state -> class the spec renders for it (stateClassNames) */
        states: Record<string, string>;
    };
    scenarios: Scenario[];
    uncovered: Uncovered[];
};

export type GenerateOptions = {
    behavior: Behavior;
    /** the rendered fixture's root element (the spec's root part, e.g. `.k-grid`) */
    root: Element;
    rootSelector: string;
    component: string;
    fixture: string;
    spec: string;
    prose: ProseRow[];
    features: FeatureRow[];
};

const mods = (m: Modifiers) =>
    [ m.mod && 'Mod', m.ctrl && 'Ctrl', m.meta && 'Meta', m.alt && 'Alt', m.shift && 'Shift' ].filter(Boolean) as string[];

const triggerText = (t: Trigger) => {
    switch (t.kind) {
        case 'key': return [ ...mods(t), t.key ].join('+');
        case 'pointer': return [ ...mods(t), t.name ].join('+');
        case 'focus': return `focus.${t.name}`;
        case 'intent': return `intent:${t.name}`;
    }
};

const modifiersOf = (t: Trigger): Modifiers => {
    if (t.kind !== 'key' && t.kind !== 'pointer') { return {}; }
    const { alt, shift, mod, ctrl, meta } = t;
    return Object.fromEntries(Object.entries({ alt, shift, mod, ctrl, meta }).filter(([ , v ]) => v)) as Modifiers;
};

const sameTrigger = (a: Trigger, b: Trigger) => a.kind === b.kind && triggerText(a) === triggerText(b);

export function generateScenarios(o: GenerateOptions): ScenarioFile {
    const { config } = o.behavior;
    const rows = Array.from(o.root.querySelectorAll(config.rows));
    const cellsOf = (row: Element | undefined) => !row ? [] : config.cells
        ? Array.from(row.children).filter(c => c.matches(config.cells!))
        : [ row ];

    // Same collection the runtime builds from the DOM (withBehavior.tsx).
    const collection: Collection = {
        keys: rows.map((_, i) => String(i)),
        cols: r => Math.max(1, cellsOf(rows[r]).length),
        selectable: r => !config.selectable || !!rows[r]?.matches(config.selectable),
        isData: r => !config.dataRows || !!rows[r]?.matches(config.dataRows)
    };

    const locate = (el: Element | null): Cell | undefined => {
        const rowEl = el?.closest(config.rows);
        if (!rowEl) { return undefined; }
        const row = rows.indexOf(rowEl);
        if (row < 0) { return undefined; }
        const cellEl = config.cells ? el!.closest(config.cells) : rowEl;
        return { row, col: Math.max(0, cellsOf(rowEl).indexOf(cellEl as Element)) };
    };

    const text = (el: Element | undefined) =>
        (el?.getAttribute('aria-label') || el?.textContent || '').replace(/\s+/g, ' ').trim();
    const loc = (cell: Cell, extra: Partial<Loc> = {}): Loc => {
        const el = config.cells ? cellsOf(rows[cell.row])[cell.col] : rows[cell.row];
        return { row: cell.row, col: cell.col, ...extra, label: `r${cell.row}c${cell.col} "${text(el)}"${extra.inner ? ' › inner' : ''}` };
    };
    const rowLoc = (row: number): Loc => ({ row, label: `r${row} "${text(cellsOf(rows[row])[0])}…"` });

    const defaults = Object.fromEntries(o.features.map(f => [ f.name, f.default ]));
    /**
     * The runtime's precedence: the first active rule whose trigger, conditions and part match wins (initial state: closed).
     * Active = every feature it requires is on, with `enabled` on and the rest at the spec default.
     */
    const winner = (trigger: Trigger, target: Element, enabled: string[]): Rule | undefined => o.behavior.rules.find(r => {
        if (r.requires?.some(f => !enabled.includes(f) && !defaults[f])) { return false; }
        if (!sameTrigger(r.on, trigger)) { return false; }
        if (r.when?.includes('opened')) { return false; }
        if (r.at && !(r.exact ? target.matches(r.at) : target.closest(r.at))) { return false; }
        if (r.from && !target.closest(r.from)) { return false; }
        return true;
    });

    // Prefer the middle of the data rows: every direction is observable there.
    const dataRows = rows.map((_, r) => r).filter(r => collection.isData(r));
    const center = {
        row: dataRows[Math.floor((dataRows.length - 1) / 2)] ?? 0,
        col: Math.floor((collection.cols(dataRows[0] ?? 0) - 1) / 2)
    };
    const preference = (c: Cell) =>
        (collection.isData(c.row) ? 0 : 1000) + Math.abs(c.row - center.row) * 10 + Math.abs(c.col - center.col);

    const proseOf = (rule: Rule): Scenario['source'] => {
        const tag = rule.source.keyboard ? 'keyboard' : 'ux';
        const ref = (rule.source.keyboard ?? rule.source.ux)!;
        const row = o.prose.find(p => p.tag === tag && p.ref === ref);
        return { tag, ref, text: row?.text ?? '', line: row?.line };
    };
    const cite = (r: Rule) => `${r.layer ?? o.behavior.layer} ${r.source.keyboard ?? r.source.ux}`;

    const scenarios: Scenario[] = [];
    const uncovered: Uncovered[] = [];
    const ids = new Set<string>();

    for (const rule of o.behavior.rules) {
        const source = proseOf(rule);
        const layer = rule.layer ?? o.behavior.layer;
        const requires = [ ...(rule.requires ?? []) ].sort();
        const skip = (reason: string) => uncovered.push({ ref: source.ref, layer, trigger: triggerText(rule.on), reason });
        let id = `${layer} › ${source.tag}:${source.ref}`;
        if (ids.has(id)) { id = `${id} (${triggerText(rule.on)})`; }

        if (rule.on.kind === 'focus') { skip('focus.out scenarios are not generated yet'); continue; }

        if (rule.on.kind === 'intent') {
            const fromEl = rule.from ? o.root.querySelector(rule.from) : null;
            const from = fromEl && locate(fromEl);
            if (!from || !rule.raise) { skip(!from ? 'fixture has no part the intent can come from' : 'raises nothing'); continue; }
            ids.add(id);
            scenarios.push({ id, layer, source, requires, given: {}, when: { intent: rule.on.name, from: loc(from) }, then: { raise: rule.raise } });
            continue;
        }

        const returnsToTarget = rule.then.some(t => t.type === 'focus' && t.to === 'target');
        const needsInner = returnsToTarget || rule.then.some(t => t.type === 'focus' && t.to === 'inner');
        const parts = rule.at ? Array.from(o.root.querySelectorAll(rule.at)) : [];
        const reasons = new Set<string>();
        let best: { score: number; scenario: Scenario } | undefined;

        for (const part of parts) {
            const cell = locate(part);
            if (!cell) { reasons.add('part is outside the navigable rows'); continue; }
            const inner = part.querySelector(FOCUSABLE);
            if (needsInner && !inner) { reasons.add('part has no focusable content'); continue; }
            // "returns the focus back to the cell": the key is pressed on the element inside the part
            const target = returnsToTarget ? inner! : part;
            const won = winner(rule.on, target, requires);
            if (won !== rule) { reasons.add(`${won ? cite(won) : 'no rule'} wins here`); continue; }

            const isPointer = rule.on.kind === 'pointer';
            const start = initialState({ focus: isPointer ? null : cell });
            const { state, commands } = reduce(start, rule.then, { ...collection, target: cell });

            const then: Scenario['then'] = {};
            if (commands.includes('focusInner')) { then.focus = loc(cell, { inner: true }); }
            if (commands.includes('focusState') && state.focus) { then.focus = loc(state.focus); }
            if (state.selected.join() !== start.selected.join()) { then.selected = state.selected.map(k => rowLoc(Number(k))); }
            if (rule.raise) { then.raise = rule.raise; }

            const focusMoved = !!then.focus &&
                (then.focus.row !== cell.row || then.focus.col !== cell.col || !!then.focus.inner !== returnsToTarget);
            if (!focusMoved && !then.selected) { reasons.add('outcome is not observable from any start'); continue; }

            const score = preference(cell);
            if (best && best.score <= score) { continue; }
            best = {
                score,
                scenario: {
                    id, layer, source, requires,
                    given: isPointer ? {} : { focus: loc(cell, returnsToTarget ? { inner: true } : {}) },
                    when: rule.on.kind === 'key'
                        ? { key: { key: rule.on.key, ...modifiersOf(rule.on) } }
                        : { click: { ...(part.matches(config.rows) ? rowLoc(cell.row) : loc(cell)), ...modifiersOf(rule.on) } },
                    then
                }
            };
        }

        if (!best) {
            skip(parts.length ? [ ...reasons ].join('; ') : `fixture has no element matching ${rule.at}`);
            continue;
        }
        ids.add(id);
        scenarios.push(best.scenario);
    }

    return {
        version: 1,
        component: o.component,
        fixture: o.fixture,
        spec: o.spec,
        features: Object.fromEntries(o.features.map(f => [ f.name, { default: f.default, text: f.text, line: f.line } ])),
        locate: {
            root: o.rootSelector,
            rows: config.rows,
            cells: config.cells,
            focusable: FOCUSABLE,
            states: { selected: 'k-selected' }
        },
        scenarios,
        uncovered
    };
}
