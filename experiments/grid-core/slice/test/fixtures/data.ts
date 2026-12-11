import type { AnyRule, Features } from '../../src/core';

export type Row = { id: string; name: string; price: string };

export const initialData: Row[] = [
    { id: '1', name: 'Chai', price: '18' },
    { id: '2', name: 'Chang', price: '19' },
    { id: '3', name: 'Aniseed', price: '10' },
    { id: '4', name: 'Ikura', price: '18' }
];

/** Every fixture renders a "before" button followed by a grid with columns Id (read-only), Name, Price. */
export type PageProps = { features: Features; rules?: AnyRule[] };

export type Fixture = {
    name: string;
    /** Render the page into `host` (already attached to the document); return the teardown. Framework-neutral. */
    mount: (host: HTMLElement, props: PageProps) => (() => void) | Promise<() => void>;
    /** Only our core can drop a rule; the suites' logic is not data. */
    ownRules: boolean;
    /**
     * Confirmed differences from the contract, by test title → what the implementation does instead.
     * Those tests run as `it.fails`: they turn red if the implementation starts to conform.
     */
    divergences?: Record<string, string>;
};
