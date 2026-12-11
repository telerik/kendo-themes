import {
    createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState,
    type ComponentType, type ReactNode
} from 'react';
import { reduce, type Collection, type Command } from './reduce';
import { FOCUSABLE } from './focusable';
import { initialState, type Behavior, type Cell, type Features, type Modifiers, type State, type Trigger } from './types';
import { describeRule } from './describe';

/* ------------------------------------------------------------------ */
/* Intent bus: intents bubble child -> parent layer -> demo            */
/* ------------------------------------------------------------------ */

export type Payload = Record<string, unknown>;
type IntentHandler = (name: string, payload: Payload, source: Element | null) => void;

const IntentContext = createContext<IntentHandler>(() => { /* unhandled at the top */ });

/** The demo layer: receives whatever intents nobody below handled. */
export const DemoLayer = ({ onIntent, children }: { onIntent: (name: string, payload: Payload) => void; children: ReactNode }) => (
    <IntentContext.Provider value={(n, p) => onIntent(n, p)}>{children}</IntentContext.Provider>
);

/* ------------------------------------------------------------------ */
/* Devtools: trace of matched rules / raised intents + live state      */
/* ------------------------------------------------------------------ */

export type TraceEntry = {
    id: number;
    layer: string;
    source: string;
    kind: 'rule' | 'intent' | 'demo';
    text: string;
    payload?: Payload;
};

export type Devtools = {
    trace: (entry: Omit<TraceEntry, 'id'>) => void;
    report: (id: string, label: string, state: State | null) => void;
};

export const DevtoolsContext = createContext<Devtools | null>(null);

/* ------------------------------------------------------------------ */
/* withBehavior                                                       */
/* ------------------------------------------------------------------ */

export type BehaviorApi = {
    state: State;
    /** resolved features: the spec defaults (`View.features`) overridden by flat props (`navigation={true}`) */
    features: Features;
    /** spread on the element that wraps the View */
    rootProps: {
        ref: (el: HTMLElement | null) => void;
        'data-behavior': string;
        onKeyDown: (e: React.KeyboardEvent) => void;
        onClick: (e: React.MouseEvent) => void;
        onBlur: (e: React.FocusEvent) => void;
        onFocus: (e: React.FocusEvent) => void;
    };
    /** spread on the container of portalled parts (popups): they count as "inside" and their events reach the runtime */
    portalProps: {
        ref: (el: HTMLElement | null) => void;
        onBlur: (e: React.FocusEvent) => void;
        onMouseDown: (e: React.MouseEvent) => void;
        onKeyDown: (e: React.KeyboardEvent) => void;
        onClick: (e: React.MouseEvent) => void;
    };
    /** element of the root, for positioning popups */
    rootEl: () => HTMLElement | null;
    isFocused: (row: number, col?: number) => boolean;
    isSelected: (key: string) => boolean;
    /** roving tabindex helper */
    tabIndex: (row: number, col?: number) => 0 | -1;
};

/**
 * Wire = the adapter between runtime state and the View's props.
 * When a spec is "behavior-ready" (RFC §5.1) this shrinks to almost nothing.
 */
export type Wire<P> = {
    init?: (props: P) => Partial<State>;
    /** data-driven collection; defaults to querying `config.rows` in the DOM */
    collection?: (props: P) => Pick<Collection, 'keys' | 'cols'> & Partial<Pick<Collection, 'selectable'>>;
    render: (View: any, props: P, api: BehaviorApi) => ReactNode;
};

type DomEvent =
    | { kind: 'key'; e: React.KeyboardEvent }
    | { kind: 'pointer'; name: 'click'; e?: React.MouseEvent }
    | { kind: 'focus'; name: 'out'; e?: React.FocusEvent }
    | { kind: 'intent'; name: string };

const keyName = (e: React.KeyboardEvent) => e.key === ' ' ? 'Space' : e.key;

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

/** Exact modifier match. `mod` ("Control/Cmd(Mac)") is Cmd on macOS and Ctrl elsewhere. */
const matchModifiers = (t: Modifiers, e: { altKey: boolean; shiftKey: boolean; ctrlKey: boolean; metaKey: boolean }) => {
    const ctrl = !!t.ctrl || (!!t.mod && !isMac);
    const meta = !!t.meta || (!!t.mod && isMac);
    return !!t.alt === e.altKey && !!t.shift === e.shiftKey && ctrl === e.ctrlKey && meta === e.metaKey;
};

function matchTrigger(t: Trigger, ev: DomEvent): boolean {
    if (t.kind !== ev.kind) { return false; }
    if (t.kind === 'key' && ev.kind === 'key') {
        return t.key === keyName(ev.e) && matchModifiers(t, ev.e);
    }
    if (t.kind === 'pointer' && ev.kind === 'pointer') {
        const e = ev.e ?? { altKey: false, shiftKey: false, ctrlKey: false, metaKey: false };
        return t.name === ev.name && matchModifiers(t, e);
    }
    if (t.kind === 'focus' && ev.kind === 'focus') {
        return t.name === ev.name;
    }
    if (t.kind === 'intent' && ev.kind === 'intent') {
        return t.name === ev.name;
    }
    return false;
}


export function withBehavior<P extends object>(View: ComponentType<any>, behavior: Behavior, wire: Wire<P>) {
    const { config } = behavior;
    const defaults: Features = (View as any).features ?? {};

    /** Flat feature props (`navigation={true}`) are named by the spec's `features` static; P declares them. */
    function Interactive(allProps: P) {
        const features: Features = { ...defaults };
        const props = { ...allProps } as P;
        for (const name of Object.keys(defaults)) {
            if (name in allProps) {
                features[name] = !!(allProps as any)[name];
                delete (props as any)[name];
            }
        }

        const instanceId = useId();
        const parentIntent = useContext(IntentContext);
        const devtools = useContext(DevtoolsContext);
        const label = (props as any)['aria-label'] ?? behavior.component;

        const [ state, setState ] = useState<State>(() => initialState(wire.init?.(props)));
        const stateRef = useRef(state);
        stateRef.current = state;

        const root = useRef<HTMLElement | null>(null);
        const portal = useRef<HTMLElement | null>(null);
        const pendingFocus = useRef(false);

        const scopes = () => [ root.current, portal.current ].filter(Boolean) as HTMLElement[];
        const inScope = (el: Element | null) => !!el && scopes().some(s => s.contains(el));
        const rowEls = () => scopes().flatMap(s => Array.from(s.querySelectorAll(config.rows)));
        const cellsOf = (row: Element | undefined) => !row ? [] : config.cells
            ? Array.from(row.children).filter(c => c.matches(config.cells!))
            : [ row ];

        const collection = (): Collection => {
            const rows = rowEls();
            const fromWire = wire.collection?.(props);
            return {
                keys: fromWire?.keys ?? rows.map((r, i) => (r as HTMLElement).dataset.key ?? String(i)),
                cols: fromWire?.cols ?? (r => Math.max(1, cellsOf(rows[r]).length)),
                selectable: fromWire?.selectable ?? (r => !config.selectable || !!rows[r]?.matches(config.selectable)),
                isData: r => !config.dataRows || !!rows[r]?.matches(config.dataRows)
            };
        };

        const locate = (el: Element | null): Cell | undefined => {
            const rowEl = el?.closest(config.rows);
            if (!rowEl) { return undefined; }
            const row = rowEls().indexOf(rowEl);
            if (row < 0) { return undefined; }
            const cellEl = config.cells ? el!.closest(config.cells) : rowEl;
            const col = Math.max(0, cellsOf(rowEl).indexOf(cellEl as Element));
            return { row, col };
        };

        const raise = useRef<(name: string, payload: Payload) => void>(null!);
        raise.current = (name, payload) => {
            devtools?.trace({ layer: behavior.layer, source: label, kind: 'intent', text: name, payload });
            parentIntent(name, payload, root.current);
        };

        /** Find the first matching rule and apply it. Returns true when the event was consumed. */
        const run = useRef<(ev: DomEvent, target: Element | null, payload?: Payload) => boolean>(null!);
        run.current = (ev, target, payload = {}) => {
            const current = stateRef.current;

            for (const rule of behavior.rules) {
                if (rule.requires && !rule.requires.every(f => features[f])) { continue; }
                if (!matchTrigger(rule.on, ev)) { continue; }
                if (rule.when && !rule.when.every(c => c === 'opened' ? current.opened : !current.opened)) { continue; }

                let part: Element | null = null;
                if (rule.at) {
                    part = !target ? null : rule.exact ? (target.matches(rule.at) ? target : null) : target.closest(rule.at);
                    if (!part || !inScope(part)) { continue; }
                }
                if (rule.from) {
                    part = target?.closest(rule.from) ?? null;
                    if (!part || !inScope(part)) { continue; }
                }

                const ctx = { ...collection(), target: locate(part ?? target) };
                const { state: next, commands } = reduce(current, rule.then, ctx);

                stateRef.current = next;
                setState(next);
                applyCommands(commands, part);

                devtools?.trace({ layer: rule.layer ?? behavior.layer, source: label, kind: 'rule', text: describeRule(rule) });

                if (rule.raise && !(rule.raiseIf === 'valueChanged' && next.value === current.value)) {
                    const data = { ...(part instanceof HTMLElement ? part.dataset : {}) };
                    raise.current(rule.raise, ev.kind === 'intent'
                        ? { ...payload, ...data }
                        : { ...data, value: next.value, selected: next.selected });
                }
                if (ev.kind !== 'intent' && !rule.native) {
                    ev.e?.preventDefault();
                }
                return true;
            }
            return false;
        };

        const applyCommands = (commands: Command[], part: Element | null) => {
            if (commands.includes('focusState')) { pendingFocus.current = true; }
            if (commands.includes('focusInner')) {
                (part?.querySelector(FOCUSABLE) as HTMLElement | null)?.focus();
            }
        };

        // Move DOM focus after the View re-rendered with the new state.
        useLayoutEffect(() => {
            if (!pendingFocus.current) { return; }
            pendingFocus.current = false;
            const f = state.focus;
            if (config.focusModel === 'roving') {
                if (!f) { return; }
                const cell = cellsOf(rowEls()[f.row])[f.col] as HTMLElement | undefined;
                cell?.focus();
            } else {
                const sel = config.focusHost ?? '[tabindex="0"]';
                const host = root.current?.matches(sel) ? root.current : root.current?.querySelector(sel);
                (host as HTMLElement | null | undefined)?.focus();
                if (f) { (rowEls()[f.row] as HTMLElement | undefined)?.scrollIntoView?.({ block: 'nearest' }); }
            }
        });

        // focus.out: DOM focus left the component and its popups (relatedTarget outside every scope)
        const onBlur = (e: React.FocusEvent) => {
            if (inScope(e.relatedTarget as Element | null)) { return; }
            run.current({ kind: 'focus', name: 'out', e }, null);
        };

        useEffect(() => {
            devtools?.report(instanceId, `${behavior.component} · ${label}`, state);
        }, [ state ]);
        useEffect(() => () => devtools?.report(instanceId, '', null), []);

        // Intents raised by children inside this component reach this layer first.
        const childIntent = useCallback<IntentHandler>((name, payload, source) => {
            if (!run.current({ kind: 'intent', name }, source, payload)) {
                parentIntent(name, payload, source);
            }
        }, [ parentIntent ]);

        const api: BehaviorApi = {
            state,
            features,
            rootProps: {
                ref: (el) => { root.current = el; },
                'data-behavior': behavior.component,
                onKeyDown: (e) => {
                    if (run.current({ kind: 'key', e }, e.target as Element)) { e.stopPropagation(); }
                },
                onClick: (e) => {
                    if (run.current({ kind: 'pointer', name: 'click', e }, e.target as Element)) { e.stopPropagation(); }
                },
                onBlur,
                // Roving tabindex bookkeeping: Tab into a cell syncs focus state (no rule, no trace).
                onFocus: (e) => {
                    if (config.focusModel !== 'roving' || !config.cells) { return; }
                    if (!(e.target as Element).matches(config.cells)) { return; }
                    const cell = locate(e.target as Element);
                    const f = stateRef.current.focus;
                    if (cell && (!f || f.row !== cell.row || f.col !== cell.col)) {
                        stateRef.current = { ...stateRef.current, focus: cell };
                        setState(stateRef.current);
                    }
                }
            },
            portalProps: {
                ref: (el) => { portal.current = el; },
                onBlur,
                // activedescendant focus model: DOM focus stays on the host while the popup is used with a pointer
                onMouseDown: (e) => {
                    if (config.focusModel === 'activedescendant') { e.preventDefault(); }
                },
                onKeyDown: (e) => {
                    if (run.current({ kind: 'key', e }, e.target as Element)) { e.stopPropagation(); }
                },
                onClick: (e) => {
                    if (run.current({ kind: 'pointer', name: 'click', e }, e.target as Element)) { e.stopPropagation(); }
                }
            },
            rootEl: () => root.current,
            isFocused: (row, col = 0) => !!state.focus && state.focus.row === row && state.focus.col === col,
            isSelected: (k) => state.selected.includes(k),
            tabIndex: (row, col = 0) => {
                const f = state.focus ?? { row: 0, col: 0 };
                return f.row === row && f.col === col ? 0 : -1;
            }
        };

        return (
            <IntentContext.Provider value={childIntent}>
                {wire.render(View, props, api)}
            </IntentContext.Provider>
        );
    }

    Interactive.displayName = `withBehavior(${behavior.component})`;
    Interactive.behavior = behavior;
    Interactive.View = View;
    Interactive.features = defaults;
    return Interactive;
}
