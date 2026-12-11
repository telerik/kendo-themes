import { process } from '@progress/kendo-data-query';
import type { Config, Row, State } from './types';

// Data operations are delegated to kendo-data-query, which both KR and KA use: the core owns the *state*
// (sort, page, later filter/group) and the *when*; the package owns the *how*.

let cache: { data: Row[]; key: string; rows: Row[] } | undefined;

export const visibleRows = (cfg: Config, s: Pick<State, 'sort' | 'skip'>): Row[] => {
    const page = cfg.features.paging ? { skip: s.skip, take: cfg.features.paging } : {};
    const key = JSON.stringify([ s.sort, page ]);
    if (cache?.data !== cfg.data || cache.key !== key) {
        cache = { data: cfg.data, key, rows: process(cfg.data, { sort: s.sort, ...page }).data as Row[] };
    }
    return cache.rows;
};

export const rowIds = (cfg: Config, s: Pick<State, 'sort' | 'skip'>): string[] => visibleRows(cfg, s).map(r => r.id);

/** All rows in view order, across pages (sorted, not paged). */
export const allRowIds = (cfg: Config, s: Pick<State, 'sort'>): string[] =>
    (process(cfg.data, { sort: s.sort }).data as Row[]).map(r => r.id);
