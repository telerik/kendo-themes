import { rules as defaultRules } from './rules';
import { rowIds } from './data';
import { editorIn } from './view';
import type { AnyRule, Config, Ctx, Input, Mode, Result, State, Trace } from './types';

export const initialState = (cfg: Config): State => ({
    focus: null,
    // KR getFirstDataCell: the first tab stop is the first data cell, not the header
    tabStop: { r: cfg.headerRows, c: 0 },
    edit: null,
    selected: [],
    anchor: null,
    sort: [],
    skip: 0
});

const keyName = (key: string) => (key === ' ' ? 'Space' : key);

/** Events that do not depend on the mode (focus enters/leaves the grid, pager buttons sit outside the table). */
const MODELESS: Input['type'][] = [ 'focus', 'blur', 'pager' ];

const modeOf = (c: Ctx): Mode | null =>
    c.input.type === 'focus' || c.input.type === 'blur' || c.input.type === 'pager' ? null : editorIn(c, c.prev, c.input.target) ? 'editing' : 'browsing';

const keysOf = (r: AnyRule) => (r.on === 'key' ? r.keys!.split(' ') : []);

const applies = (r: AnyRule, on: Input['type'], mode: Mode | null, key?: string) =>
    r.on === on && (!r.mode || r.mode === mode) && (on !== 'key' || keysOf(r).includes(key!));

/** Why an applicable rule does not run, or null when it does. */
const skipReason = (r: AnyRule, c: Ctx): string | null => {
    const on = (f: keyof Config['features']) => !!c.config.features[f];
    const missing = [ r.needs ?? [] ].flat().filter(f => !on(f));
    if (missing.length) { return `needs ${missing.join(' + ')}`; }
    if (r.unless && on(r.unless)) { return `${r.unless} is on`; }
    if (r.if && !(r.if as (c: Ctx) => boolean)(c)) { return 'condition is false'; }
    return null;
};

export const dispatch = (state: State, input: Input, config: Config, rules: AnyRule[] = defaultRules): Result => {
    const c: Ctx = { rows: rowIds(config, state), prev: state, next: { ...state }, input, config, intents: [], preventDefault: false };
    const mode = modeOf(c);
    const key = input.type === 'key' ? keyName(input.key) : undefined;
    const trace: Trace = { mode, on: input.type, key, rules: [] };
    const fired: string[] = [];
    for (const r of rules.filter(r => applies(r, input.type, mode, key))) {
        const skip = skipReason(r, c);
        trace.rules.push({ id: r.id, skip });
        if (skip) { continue; }
        (r.do as (c: Ctx) => void)(c);
        if (r.prevent) { c.preventDefault = true; }
        fired.push(r.id);
    }
    return { state: c.next, intents: c.intents, preventDefault: c.preventDefault, fired, trace };
};

// ---------- rule-list transforms (for tests and decisions) ----------

/** The rules without the ones flagged `quirk` (what the grid would do if the team rejects them). */
export const withoutQuirks = (rules: AnyRule[] = defaultRules) => rules.filter(r => !r.quirk);

/** The rules without the named ones. */
export const without = (ids: string[], rules: AnyRule[] = defaultRules) => rules.filter(r => !ids.includes(r.id));

export type ChartRow = { mode: Mode | '*'; on: Input['type']; keys?: string; rule: AnyRule | null };

/**
 * The mode × event chart, computed from the rules (docs, the demo panel). Keys that behave the same in both modes are
 * grouped; `rule: null` = the event does nothing in that mode while it does something in the other.
 */
export const chartOf = (rules: AnyRule[] = defaultRules): ChartRow[] => {
    const out: ChartRow[] = [];
    for (const on of MODELESS) { out.push(...rules.filter(r => r.on === on).map(rule => ({ mode: '*' as const, on, rule }))); }
    const modes: Mode[] = [ 'browsing', 'editing' ];
    const keys = [ ...new Set(rules.flatMap(keysOf)) ];
    const ids = (mode: Mode, on: Input['type'], key?: string) => rules.filter(r => applies(r, on, mode, key)).map(r => r.id).join();
    const groups = new Map<string, string[]>();
    for (const k of keys) {
        const sig = modes.map(m => ids(m, 'key', k)).join('|');
        groups.set(sig, [ ...(groups.get(sig) ?? []), k ]);
    }
    for (const mode of modes) {
        const add = (on: Input['type'], keys?: string[]) => {
            const matched = rules.filter(r => applies(r, on, mode, keys?.[0]));
            const other = rules.some(r => modes.some(m => applies(r, on, m, keys?.[0])));
            if (!other) { return; }
            const k = keys?.join(' ');
            out.push(...(matched.length ? matched : [ null ]).map(rule => ({ mode, on, keys: k, rule })));
        };
        add('press');
        for (const g of groups.values()) { add('key', g); }
        add('type');
    }
    return out;
};

export { rules } from './rules';
export { editorAt } from './view';
export { rowIds, visibleRows } from './data';
export type * from './types';
