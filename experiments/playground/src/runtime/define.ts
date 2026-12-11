import type { Behavior, BehaviorConfig, Condition, FocusTarget, Layer, Outcome, Part, Rule, SelectTarget, Source, SpecRef, Trigger } from './types';

/* ---------- parts ---------- */

type SpecComponent = { className: string; folderName: string | null };
const refs = (specs: Record<string, SpecComponent>): SpecRef[] =>
    Object.entries(specs).map(([ name, s ]) => ({ name, className: s.className, folderName: s.folderName }));
const cls = (s: SpecRef) => `.${s.className.trim().split(/\s+/).join('.')}`;

/** `part({ TableTd, GridHeaderCell })` -> `.k-table-td, .k-header`: the root element of any of the given specs */
export const part = (specs: Record<string, SpecComponent>): Part => {
    const r = refs(specs);
    return { selector: r.map(cls).join(', '), specs: r };
};

/** `part.within({ GridFilterRow }, { TableTd })` -> `.k-filter-row > .k-table-td` */
part.within = (outer: Record<string, SpecComponent>, inner: Record<string, SpecComponent>): Part => {
    const o = refs(outer), i = refs(inner);
    return { selector: o.flatMap(a => i.map(b => `${cls(a)} > ${cls(b)}`)).join(', '), specs: [ ...o, ...i ] };
};

/** A part no spec defines yet: hand-written selector, reported as spec debt. */
export const provisional = (selector: string, debt: string): Part => ({ selector, specs: [], debt });

const selectorOf = (p: string | Part) => (typeof p === 'string' ? p : p.selector);

/* ---------- triggers ---------- */

export const pointer = {
    click: { kind: 'pointer', name: 'click' } as Trigger,
    ctrlClick: { kind: 'pointer', name: 'click', ctrl: true } as Trigger
};

/** DOM focus leaves the component and its popups */
export const focusOut: Trigger = { kind: 'focus', name: 'out' };

/** `key('ArrowDown')`, `key('Alt+ArrowDown')`, `key('Mod+Home')`, `key('Ctrl+Space')`, `key('Meta+Enter')` */
export const key = (combo: string): Trigger => {
    const parts = combo.split('+');
    const k = parts.pop()!;
    return {
        kind: 'key',
        key: k,
        ...(parts.includes('Alt') && { alt: true }),
        ...(parts.includes('Shift') && { shift: true }),
        ...(parts.includes('Mod') && { mod: true }),
        ...(parts.includes('Ctrl') && { ctrl: true }),
        ...(parts.includes('Meta') && { meta: true })
    };
};

export const intent = (name: string): Trigger => ({ kind: 'intent', name });

/* ---------- outcomes ---------- */

export const focus = (to: FocusTarget): Outcome => ({ type: 'focus', to });
export const select = (of: SelectTarget, mode: 'single' | 'toggle' | 'add' = 'single'): Outcome => ({ type: 'select', of, mode });
export const open = (): Outcome => ({ type: 'open' });
export const close = (): Outcome => ({ type: 'close' });
export const toggle = (): Outcome => ({ type: 'toggle' });

/* ---------- rule builder ---------- */

export class RuleBuilder {
    readonly rule: Rule;

    constructor(on: Trigger) {
        this.rule = { on, then: [], source: {} };
    }

    at(target: string | Part, opts: { exact?: boolean } = {}) {
        this.rule.at = selectorOf(target);
        if (opts.exact) { this.rule.exact = true; }
        return this;
    }

    from(target: string | Part) {
        this.rule.from = selectorOf(target);
        return this;
    }

    when(...conditions: Condition[]) {
        this.rule.when = conditions;
        return this;
    }

    then(...outcomes: Outcome[]) {
        this.rule.then.push(...outcomes);
        return this;
    }

    raise(name: string, opts: { if?: 'valueChanged' } = {}) {
        this.rule.raise = name;
        if (opts.if) { this.rule.raiseIf = opts.if; }
        return this;
    }

    native() {
        this.rule.native = true;
        return this;
    }

    /** Features (spec `@feature` rows) whose Gates list this rule's source row. */
    requires(...features: string[]) {
        this.rule.requires = [ ...(this.rule.requires ?? []), ...features ];
        return this;
    }

    /** The spec `@keyboard` / `@ux` row this rule was extracted from. Required. */
    source(ref: Source) {
        this.rule.source = { ...this.rule.source, ...ref };
        return this;
    }
}

export const on = (trigger: Trigger) => new RuleBuilder(trigger);

export const behavior = (
    component: string,
    layer: Layer,
    config: BehaviorConfig,
    rules: RuleBuilder[]
): Behavior => {
    const unsourced = rules.map(r => r.rule).filter(r => !r.source.keyboard && !r.source.ux);
    if (unsourced.length) {
        throw new Error(`[${component}] ${unsourced.length} rule(s) without .source(): extract rules from the spec's @keyboard / @ux rows, never invent them (RFC D12).`);
    }
    return { component, layer, config, rules: rules.map(r => r.rule) };
};

/** Layer composition: e.g. Grid (component) + filter row (composite). Outer layers are matched first. */
export const compose = (base: Behavior, ...layers: Behavior[]): Behavior => ({
    ...base,
    rules: [ ...layers, base ].flatMap(b => b.rules.map(r => ({ ...r, layer: r.layer ?? b.layer })))
});
