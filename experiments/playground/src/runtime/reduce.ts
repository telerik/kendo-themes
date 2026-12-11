import type { Cell, Outcome, State } from './types';

export type Collection = {
    /** identity of each row (data-key or index) */
    keys: string[];
    /** number of cells in a row (1 for 1D collections) */
    cols: (row: number) => number;
    /** whether a row can be selected */
    selectable: (row: number) => boolean;
    /** whether a row is a data row (not header / filter row) */
    isData: (row: number) => boolean;
};

export type ReduceContext = Collection & {
    /** the part the trigger happened on, if it is inside the collection */
    target?: Cell;
};

/** Side effects the DOM layer must perform; the reducer itself stays pure. */
export type Command = 'focusState' | 'focusInner';

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

const selectedRow = (state: State, ctx: ReduceContext) => {
    const key = state.value ?? state.selected[0];
    const row = key === undefined ? -1 : ctx.keys.indexOf(key);
    return row;
};

const moveRow = (from: number, delta: number, ctx: ReduceContext) =>
    clamp(from + delta, 0, ctx.keys.length - 1);

function focusTarget(to: string, state: State, ctx: ReduceContext): Cell | null {
    const last = ctx.keys.length - 1;
    const current = state.focus ?? { row: 0, col: 0 };
    const keepCol = (row: number): Cell => ({ row, col: clamp(current.col, 0, ctx.cols(row) - 1) });

    switch (to) {
        case 'target': return ctx.target ?? null;
        case 'selected': {
            const row = selectedRow(state, ctx);
            return { row: row < 0 ? 0 : row, col: 0 };
        }
        case 'next': return state.focus ? keepCol(moveRow(current.row, 1, ctx)) : keepCol(0);
        case 'prev': return state.focus ? keepCol(moveRow(current.row, -1, ctx)) : keepCol(0);
        case 'first': return keepCol(0);
        case 'last': return keepCol(last);
        case 'nextCell': return { row: current.row, col: clamp(current.col + 1, 0, ctx.cols(current.row) - 1) };
        case 'prevCell': return { row: current.row, col: clamp(current.col - 1, 0, ctx.cols(current.row) - 1) };
        case 'rowStart': return { row: current.row, col: 0 };
        case 'rowEnd': return { row: current.row, col: ctx.cols(current.row) - 1 };
        case 'gridStart': {
            const row = ctx.keys.findIndex((_, r) => ctx.isData(r));
            return row < 0 ? state.focus : { row, col: 0 };
        }
        case 'gridEnd': {
            const row = ctx.keys.map((_, r) => r).reverse().find(r => ctx.isData(r));
            return row === undefined ? state.focus : { row, col: ctx.cols(row) - 1 };
        }
        default: return state.focus;
    }
}

function selectRow(of: string, state: State, ctx: ReduceContext): number {
    const base = selectedRow(state, ctx);
    switch (of) {
        case 'target': return ctx.target?.row ?? -1;
        case 'focused': return state.focus?.row ?? -1;
        case 'next': return base < 0 ? 0 : moveRow(base, 1, ctx);
        case 'prev': return base < 0 ? 0 : moveRow(base, -1, ctx);
        case 'first': return 0;
        case 'last': return ctx.keys.length - 1;
        default: return -1;
    }
}

export function reduce(state: State, outcomes: Outcome[], ctx: ReduceContext): { state: State; commands: Command[] } {
    let next: State = { ...state };
    const commands: Command[] = [];

    for (const outcome of outcomes) {
        switch (outcome.type) {
            case 'open': next.opened = true; break;
            case 'close': next.opened = false; break;
            case 'toggle': next.opened = !next.opened; break;

            case 'focus': {
                if (outcome.to === 'inner') {
                    commands.push('focusInner');
                    break;
                }
                if (!ctx.keys.length) { break; }
                next.focus = focusTarget(outcome.to, next, ctx);
                commands.push('focusState');
                break;
            }

            case 'select': {
                const row = selectRow(outcome.of, next, ctx);
                if (row < 0 || row >= ctx.keys.length || !ctx.selectable(row)) { break; }
                const k = ctx.keys[row];

                if (outcome.mode === 'toggle') {
                    next.selected = next.selected.includes(k)
                        ? next.selected.filter(s => s !== k)
                        : [ ...next.selected, k ];
                } else if (outcome.mode === 'add') {
                    next.selected = next.selected.includes(k) ? next.selected : [ ...next.selected, k ];
                } else {
                    next.selected = [ k ];
                }
                // RFC D2: the select outcome sets value = selected. Nothing more (no formatting/parsing).
                next.value = next.selected[next.selected.length - 1];

                if (outcome.of !== 'target' && outcome.of !== 'focused') {
                    next.focus = { row, col: next.focus?.col ?? 0 };
                }
                break;
            }
        }
    }

    return { state: next, commands };
}
