import { lazy, Suspense, useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { swatchMap } from 'virtual:swatch-map';
import { figmaCatalog } from '../../figma/catalog';
import { DevKitProvider, useDevKit } from '../context';
import { themeQuery } from '../lib/theme';
import { useThemeStatus } from '../lib/useThemeStatus';
import { ErrorBoundary, ErrorCard } from './ErrorBoundary';
import { Select } from './Select';
import '../devkit.css';
import './figma.css';

const modules = import.meta.glob<{ default: ComponentType<{ theme?: string }> }>('../../figma/*/*/*.figma.tsx');
const catalogPages = figmaCatalog.flatMap(family => family.components.map(([ id, name ]) => ({
    path: `${family.id}/${id}`,
    family: family.name,
    name,
    source: `../../figma/${family.id}/${id}/${id}.figma.tsx`,
})));
for (const source of Object.keys(modules)) {
    if (!catalogPages.some(page => page.source === source)) {
        throw new Error(`Figma page is missing catalog metadata: ${source}`);
    }
}
const pages = catalogPages.flatMap(({ source, ...page }) => {
    const load = modules[source];
    return load ? [{ ...page, component: lazy(load) }] : [];
});

function FigmaPreview({ fit, children }: { fit: boolean; children: ReactNode }) {
    const viewportRef = useRef<HTMLDivElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const viewport = viewportRef.current!;
        const stage = stageRef.current!;
        function resize() {
            const scale = fit ? Math.min(1, viewport.clientWidth / stage.offsetWidth) : 1;
            stage.style.transform = `scale(${scale})`;
            viewport.style.height = `${stage.offsetHeight * scale}px`;
        }
        const observer = new ResizeObserver(resize);
        observer.observe(stage);
        window.addEventListener('resize', resize);
        resize();
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', resize);
        };
    }, [fit]);

    return (
        <div ref={viewportRef} className="figma-viewport">
            <div ref={stageRef} className="figma-stage k-body">{children}</div>
        </div>
    );
}

function FigmaPageContent() {
    const { params, setParams } = useDevKit();
    const [fit, setFit] = useState(true);
    const status = useThemeStatus();
    const query = themeQuery(params.theme, params.swatch);
    const indexHref = `/figma${query}`;
    const isIndex = /^\/figma\/?$/.test(location.pathname);
    const path = location.pathname.replace(/^\/figma\//, '').replace(/\/$/, '');
    const selected = pages.find(page => page.path === path);
    const Kit = selected?.component;

    return (
        <main className="figma-viewer">
            {isIndex ? (
                <div className="devkit-landing">
                    <header className="devkit-landing-header">
                        <span className="devkit-landing-title">Figma kits</span>
                    </header>
                    <div className="devkit-landing-body">
                        {figmaCatalog.filter(family => pages.some(page => page.family === family.name)).map(family => (
                            <section key={family.id} className="figma-index-family">
                                <h2>{family.name}</h2>
                                {pages.filter(page => page.family === family.name).map(page => (
                                    <a key={page.path} className="devkit-test-link" href={`/figma/${page.path}${query}`}>{page.name}</a>
                                ))}
                            </section>
                        ))}
                    </div>
                </div>
            ) : Kit ? (
                <ErrorBoundary title={`Figma / ${selected.name}`} backHref={indexHref}>
                    <Suspense fallback={<p role="status">Loading Figma kit...</p>}>
                        <FigmaPreview fit={fit}><Kit theme={params.theme} /></FigmaPreview>
                    </Suspense>
                </ErrorBoundary>
            ) : (
                <ErrorCard title={location.pathname} backHref={indexHref} message="Unknown Figma kit." />
            )}

            <div className="devkit-wrapper">
                <nav className="devkit-bar" data-visible="true" aria-label="Figma preview">
                    <a className="devkit-action" href={isIndex ? `/${query}` : indexHref}>
                        {isIndex ? 'All demos' : 'Figma kits'}
                    </a>
                    <div className="devkit-sep" aria-hidden="true" />
                    <Select
                        label="Theme"
                        value={params.theme}
                        options={Object.keys(swatchMap).sort()}
                        onChange={theme => setParams({ theme })}
                    />
                    {Kit && (
                        <>
                            <div className="devkit-sep" aria-hidden="true" />
                            <button type="button" className="devkit-action" aria-pressed={fit} onClick={() => setFit(true)}>Fit</button>
                            <button type="button" className="devkit-action" aria-pressed={!fit} onClick={() => setFit(false)}>100%</button>
                        </>
                    )}
                </nav>
            </div>

            {status && (
                <div className={`devkit-toast${status.kind === 'error' ? ' devkit-toast-error' : ''}`} role="status">
                    {status.kind === 'loading' && <span className="devkit-spinner" aria-hidden="true" />}
                    <span className="devkit-toast-label">{status.kind === 'loading' ? 'Compiling' : 'Error'}</span>
                    <span className="devkit-toast-value">{status.text}</span>
                </div>
            )}
        </main>
    );
}

export function FigmaPage() {
    return <DevKitProvider><FigmaPageContent /></DevKitProvider>;
}
