import { createRequire } from 'node:module';
import { JSDOM } from 'jsdom';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Button } from '../src/button';
import { Diagram } from '../src/diagram';
import { Textbox } from '../src/textbox';
import { Toolbar } from '../src/toolbar';

const require = createRequire(import.meta.url);
const axe = require('axe-core');

describe('Diagram', () => {
    it('renders the native focusable graphics-document host and keeps controls outside its SVG content', async () => {
        const markup = renderToStaticMarkup(
            <div>
                <Toolbar>
                    <Button>Undo</Button>
                    <Textbox aria-label="Diagram title" value="Process flow" showClearButton={false} showValidationIcon={false} />
                </Toolbar>
                <Diagram aria-label="Process flow diagram" className="diagram-example" data-testid="diagram">
                    <svg viewBox="0 0 100 40">
                        <path d="M 4 20 H 96" fill="none" stroke="var(--kendo-color-primary)" />
                    </svg>
                </Diagram>
            </div>
        );
        const dom = new JSDOM(markup, { runScripts: 'dangerously' });
        const { document } = dom.window;
        const toolbar = document.querySelector('.k-toolbar');
        const diagram = document.querySelector('.k-diagram');

        expect(toolbar).not.toBeNull();
        expect(toolbar?.nextElementSibling).toBe(diagram);
        expect(diagram?.getAttribute('role')).toBe('graphics-document');
        expect(diagram?.getAttribute('tabindex')).toBe('0');
        expect(diagram?.getAttribute('aria-label')).toBe('Process flow diagram');
        expect(diagram?.classList.contains('diagram-example')).toBe(true);
        expect(diagram?.querySelector('svg path')?.getAttribute('d')).toBe('M 4 20 H 96');
        expect(diagram?.querySelector('svg path')?.getAttribute('stroke')).toBe('var(--kendo-color-primary)');
        expect(diagram?.querySelector('.k-toolbar, .k-button, .k-input')).toBeNull();
        expect(toolbar?.querySelector('.k-button')).not.toBeNull();
        expect(toolbar?.querySelector('.k-input')).not.toBeNull();

        const script = document.createElement('script');
        script.textContent = axe.source;
        document.head.appendChild(script);
        const results = await new Promise<{ violations: { id: string }[] }>((resolve, reject) => {
            (dom.window as any).axe.run(
                document,
                {
                    runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa', 'best-practice'],
                    rules: {
                        'color-contrast': { enabled: false },
                        'scrollable-region-focusable': { enabled: false },
                        region: { enabled: false },
                        'landmark-one-main': { enabled: false },
                        'landmark-unique': { enabled: false },
                        'page-has-heading-one': { enabled: false },
                        bypass: { enabled: false },
                        'html-has-lang': { enabled: false },
                        'document-title': { enabled: false },
                        'landmark-no-duplicate-banner': { enabled: false },
                        'landmark-no-duplicate-contentinfo': { enabled: false },
                        'meta-viewport': { enabled: false },
                        'duplicate-id': { enabled: false },
                    },
                },
                (error: Error | null, result: { violations: { id: string }[] }) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(result);
                    }
                }
            );
        });
        expect(results.violations.map(({ id }) => id)).toEqual([]);
        dom.window.close();
    });
});
