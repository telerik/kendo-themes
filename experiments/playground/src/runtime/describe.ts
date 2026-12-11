import type { Behavior, Modifiers, Outcome, Rule, Trigger } from './types';

const modifiers = (t: Modifiers) =>
    [ t.mod && 'Ctrl/Cmd(Mac)', t.ctrl && 'Ctrl', t.meta && 'Cmd', t.alt && 'Alt', t.shift && 'Shift' ].filter(Boolean) as string[];

export const describeTrigger = (t: Trigger): string => {
    if (t.kind === 'key') {
        return [ ...modifiers(t), t.key ].join('+');
    }
    if (t.kind === 'pointer') {
        return [ ...modifiers(t), t.name ].join('+');
    }
    if (t.kind === 'focus') {
        return 'focus leaves';
    }
    return `intent "${t.name}"`;
};

export const describeOutcome = (o: Outcome): string => {
    switch (o.type) {
        case 'focus': return `focus(${o.to})`;
        case 'select': return `select(${o.of}${o.mode === 'single' ? '' : `, ${o.mode}`})`;
        default: return `${o.type}()`;
    }
};

export const describeRule = (r: Rule): string => {
    const when = r.when ? ` [${r.when.join(', ')}]` : '';
    const where = r.at ? ` @ ${r.at}` : r.from ? ` from ${r.from}` : '';
    const then = r.then.map(describeOutcome).join(', ');
    const raise = r.raise ? ` ↑ ${r.raise}${r.raiseIf ? ` (if ${r.raiseIf})` : ''}` : '';
    return `${describeTrigger(r.on)}${where}${when} → ${then || '∅'}${raise}`;
};

/** Given / When / Then scenarios derived from rules. This is the seed for generated tests. */
export type Scenario = { id: string; given: string; when: string; then: string[]; source: string[] };

/** `@keyboard {…}`, `@ux {…}` */
export const describeSource = (r: Rule): string[] => [
    ...(r.source.keyboard ? [ `@keyboard {${r.source.keyboard}}` ] : []),
    ...(r.source.ux ? [ `@ux {${r.source.ux}}` ] : [])
];

const outcomeExpectation = (o: Outcome, b: Behavior): string => {
    switch (o.type) {
        case 'open': return 'popup is open ([aria-expanded="true"])';
        case 'close': return 'popup is closed ([aria-expanded="false"])';
        case 'toggle': return 'popup open state flips';
        case 'select': return o.mode === 'toggle'
            ? `${o.of} row flips selected / not selected; other selected rows stay selected`
            : `${o.of} row is selected ([aria-selected="true"], .k-selected)${o.mode === 'add' ? '; other selected rows stay selected' : ''}`;
        case 'focus': return o.to === 'inner'
            ? 'first focusable element inside the part has focus'
            : b.config.focusModel === 'roving'
                ? `${o.to} cell has DOM focus (tabindex="0")`
                : `${o.to} option is the aria-activedescendant (.k-focus)`;
    }
};

export const scenarios = (b: Behavior): Scenario[] => b.rules.map((r, i) => ({
    id: `${b.component}#${i + 1}`,
    given: [ b.component, r.when?.join(' and ') ].filter(Boolean).join(' · '),
    when: `${describeTrigger(r.on)}${r.at ? ` on "${r.at}"` : r.from ? ` from "${r.from}"` : ''}`,
    then: [
        ...r.then.map(o => outcomeExpectation(o, b)),
        ...(r.raise ? [ `raises intent "${r.raise}"${r.raiseIf === 'valueChanged' ? ' (only when the value changed)' : ''}` ] : []),
        ...(r.then.length || r.raise ? [] : [ 'event is consumed (does not reach parent)' ])
    ],
    source: describeSource(r)
}));
