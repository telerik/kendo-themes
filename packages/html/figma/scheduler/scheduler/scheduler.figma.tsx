import { useLayoutEffect, useRef, useState } from 'react';
import {
    cellVariants,
    eventSizes,
    eventStates,
    renderAgendaRow,
    renderEventCell,
    renderMoreEventsButton,
    renderSchedulerCell,
    renderSchedulerFooter,
    renderSchedulerToolbar,
    schedulerComponents,
} from './scheduler-examples';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import { SchedulerPart } from './scheduler-part';

const viewLabels = [ 'Day', 'Month', 'Week', 'Timeline', 'Work week', 'Agenda' ];

export default function SchedulerLayout() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [positioningError, setPositioningError] = useState<Error | null>(null);

    useLayoutEffect(() => {
        const page = pageRef.current;
        if (!page) {
            throw new Error('Scheduler positioning requires its mounted page');
        }
        const root = page;
        const doc = root.ownerDocument;
        const browser = doc.defaultView;
        if (!browser) {
            throw new Error('Scheduler positioning requires a browser window');
        }
        const view = browser;
        let disposed = false;
        let failed = false;
        let positioned = false;
        let frame: number | undefined;
        root.dataset.figmaReady = 'pending';
        const originals = new Map<HTMLElement, Map<string, { value: string; priority: string }>>();
        const writtenStyles = new Map<HTMLElement, string | null>();

        function write(node: HTMLElement, values: Record<string, string>) {
            let properties = originals.get(node);
            if (!properties) {
                properties = new Map();
                originals.set(node, properties);
            }
            for (const [property, value] of Object.entries(values)) {
                if (!properties.has(property)) {
                    properties.set(property, {
                        value: node.style.getPropertyValue(property),
                        priority: node.style.getPropertyPriority(property),
                    });
                }
                if (node.style.getPropertyValue(property) !== value) {
                    node.style.setProperty(property, value);
                }
            }
            writtenStyles.set(node, node.getAttribute('style'));
        }

        function number(value: unknown, label: string, integer = false): number {
            if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 ||
                (integer && !Number.isInteger(value))) {
                throw new Error(`Scheduler ${label} must be a nonnegative ${integer ? 'integer' : 'number'}`);
            }
            return value;
        }

        function pixels(value: string) {
            const result = parseFloat(value);
            if (!Number.isFinite(result)) {
                throw new Error(`Scheduler positioning requires a resolved pixel length, got "${value}"`);
            }
            return result;
        }

        function attributeNumber(value: string | undefined, label: string, integer = false) {
            if (!value?.trim()) {
                throw new Error(`Scheduler ${label} is required`);
            }
            return number(Number(value), label, integer);
        }

        function isRecord(value: unknown): value is Record<string, unknown> {
            return Boolean(value && typeof value === 'object' && !Array.isArray(value));
        }

        function coordinates(container: HTMLElement) {
            const style = getComputedStyle(container);
            const bounds = container.getBoundingClientRect();
            const borderBox = style.boxSizing === 'border-box';
            const width = pixels(style.width) + (borderBox ? 0
                : pixels(style.paddingLeft) + pixels(style.paddingRight) + pixels(style.borderLeftWidth) + pixels(style.borderRightWidth));
            const height = pixels(style.height) + (borderBox ? 0
                : pixels(style.paddingTop) + pixels(style.paddingBottom) + pixels(style.borderTopWidth) + pixels(style.borderBottomWidth));
            const scaleX = bounds.width / width;
            const scaleY = bounds.height / height;
            if (![scaleX, scaleY].every(scale => Number.isFinite(scale) && scale > 0)) {
                throw new Error('Scheduler positioning needs a measurable, positive-size context');
            }
            return (node: Element) => {
                const box = node.getBoundingClientRect();
                return {
                    x: (box.left - bounds.left) / scaleX - pixels(style.borderLeftWidth) + container.scrollLeft,
                    y: (box.top - bounds.top) / scaleY - pixels(style.borderTopWidth) + container.scrollTop,
                    width: box.width / scaleX,
                    height: box.height / scaleY,
                };
            };
        }

        function positionThumbs() {
            root.querySelectorAll<HTMLElement>('.k-segmented-control').forEach(control => {
                if (!control.getClientRects().length) {
                    return;
                }
                const thumb = control.querySelector<HTMLElement>(':scope > .k-segmented-control-thumb');
                const selected = control.querySelector<HTMLElement>(':scope > .k-segmented-control-button.k-selected');
                if (!thumb) {
                    throw new Error('A SegmentedControl requires its native thumb');
                }
                if (!selected) {
                    write(thumb, { display: 'none' });
                    return;
                }
                write(thumb, { display: '' });
                if (thumb.offsetParent !== control) {
                    throw new Error('A segmented thumb must be positioned inside its control');
                }
                const box = coordinates(control)(selected);
                write(thumb, {
                    display: '', transition: 'none', left: `${box.x}px`, width: `${box.width}px`,
                });
            });
        }

        function positionEvents() {
            const plans = [...root.querySelectorAll<HTMLElement>('[data-fk-scheduler-region]')]
                .filter(region => region.getClientRects().length).map(region => {
                    const kind = region.dataset.fkSchedulerRegion;
                    const layers = region.querySelectorAll<HTMLElement>('[data-fk-scheduler-events]');
                    if ((kind !== 'all-day' && kind !== 'time' && kind !== 'month' && kind !== 'timeline') ||
                        layers.length !== 1 || !region.closest('.k-scheduler')) {
                        throw new Error(`Scheduler region "${kind}" requires one native event layer`);
                    }
                    const layer = layers[0];
                    const slots = [...region.querySelectorAll<HTMLElement>('[data-fk-scheduler-day]')].map(node => {
                        const day = attributeNumber(node.dataset.fkSchedulerDay, 'slot day', true);
                        const start = kind === 'time' || kind === 'timeline'
                            ? attributeNumber(node.dataset.fkSchedulerStart, 'slot start') : 0;
                        const end = kind === 'time' || kind === 'timeline'
                            ? attributeNumber(node.dataset.fkSchedulerEnd, 'slot end') : 0;
                        if ((kind === 'time' || kind === 'timeline') && end <= start) {
                            throw new Error('Scheduler slot end must follow its start');
                        }
                        return { node, day, start, end };
                    });
                    if (!slots.length) {
                        throw new Error(`Scheduler ${kind} region requires day/time slots`);
                    }
                    const items = [...layer.querySelectorAll<HTMLElement>('[data-fk-scheduler-event]')].map(node => {
                        const data: unknown = JSON.parse(node.dataset.fkSchedulerEvent || '');
                        if (!isRecord(data)) {
                            throw new Error('Scheduler event metadata must be an object');
                        }
                        const day = number(data.day ?? (kind === 'timeline' ? 0 : undefined), 'event day', true);
                        const lane = number(data.lane ?? 0, 'event lane', true);
                        const span = number(data.span ?? 1, 'event span', true);
                        const minHeight = number(data.minHeight ?? 0, 'event minimum height');
                        const first = slots.find(slot => slot.day === day);
                        const last = slots.find(slot => slot.day === day + span - 1);
                        if (!span || !first || !last) {
                            throw new Error(`Scheduler event day/span has no matching ${kind} slots`);
                        }
                        const start = kind === 'time' || kind === 'timeline' ? number(data.start, 'event start') : 0;
                        const end = kind === 'time' || kind === 'timeline' ? number(data.end, 'event end') : 0;
                        if ((kind === 'time' || kind === 'timeline') &&
                            (end <= start || span !== 1 || (kind === 'time' && lane !== 0))) {
                            throw new Error('Scheduler timed events need increasing times, one day and a non-overlapping lane');
                        }
                        return { node, day, lane, minHeight, first, last, start, end };
                    });
                    return { region, kind, layer, slots, items };
                });

            for (const { region, items } of plans) {
                write(region, { 'min-height': region.dataset.fkSchedulerMinHeight === undefined ? ''
                    : `${attributeNumber(region.dataset.fkSchedulerMinHeight, 'region minimum height')}px` });
                items.forEach(({ node }) => write(node, { height: '' }));
            }
            const settings = plans.map(plan => {
                const style = getComputedStyle(plan.layer);
                const local = coordinates(plan.layer);
                const timePosition = (minute: number, day: number, axis: 'x' | 'y') => {
                    const slot = plan.slots.find(candidate => candidate.day === day &&
                        candidate.start <= minute && minute <= candidate.end);
                    if (!slot) {
                        throw new Error(`Scheduler time ${minute} has no rendered ${plan.kind} slot on day ${day}`);
                    }
                    const box = coordinates(plan.layer)(slot.node);
                    return box[axis] + (minute - slot.start) / (slot.end - slot.start) * box[axis === 'x' ? 'width' : 'height'];
                };
                return {
                    ...plan, local, timePosition,
                    insetX: pixels(style.paddingLeft), insetY: pixels(style.paddingTop),
                    bottom: pixels(style.paddingBottom), gap: pixels(style.rowGap),
                };
            });

            const heights = new Map<HTMLElement, number>();
            for (const plan of settings) {
                for (const item of plan.items) {
                    const first = plan.local(item.first.node);
                    const last = plan.local(item.last.node);
                    const width = plan.kind === 'timeline'
                        ? plan.timePosition(item.end, item.day, 'x') - plan.timePosition(item.start, item.day, 'x') - 2 * plan.insetX
                        : last.x + last.width - first.x - 2 * plan.insetX;
                    if (width <= 0) {
                        throw new Error('Scheduler event must fit inside a positive-width day slot');
                    }
                    write(item.node, { width: `${width}px` });
                    if (plan.kind !== 'time') {
                        const containment = item.node.style.getPropertyValue('container-type');
                        const priority = item.node.style.getPropertyPriority('container-type');
                        write(item.node, { 'container-type': 'normal', height: 'auto' });
                        try {
                            heights.set(item.node, Math.max(item.minHeight, plan.local(item.node).height));
                        } finally {
                            item.node.style.setProperty('container-type', containment, priority);
                        }
                    }
                }
            }
            const stacks = settings.map(plan => {
                const laneHeight = Math.max(0, ...plan.items.map(({ node }) => heights.get(node) || 0));
                const dateBottom = plan.kind === 'month' ? Math.max(...plan.slots.map(({ node }) => {
                    const date = node.querySelector<HTMLElement>('.k-nav-day');
                    if (!date) {
                        throw new Error('Scheduler Month slots require a native date label');
                    }
                    const style = getComputedStyle(date);
                    return plan.local(date).y + pixels(style.paddingTop) + pixels(style.lineHeight);
                })) : 0;
                if (plan.kind !== 'time' && plan.items.length) {
                    const lanes = Math.max(...plan.items.map(item => item.lane)) + 1;
                    const required = dateBottom + plan.insetY + lanes * laneHeight + (lanes - 1) * plan.gap + plan.bottom;
                    write(plan.region, { 'min-height': `${Math.max(Number(plan.region.dataset.fkSchedulerMinHeight || 0), required)}px` });
                }
                return { ...plan, laneHeight, dateBottom };
            });
            for (const plan of stacks) {
                const local = coordinates(plan.layer);
                for (const item of plan.items) {
                    if (item.node.offsetParent !== plan.layer) {
                        throw new Error('Scheduler events must use their marked event layer as positioning context');
                    }
                    const first = local(item.first.node);
                    const last = local(item.last.node);
                    let x = first.x + plan.insetX;
                    let y = (plan.kind === 'month' ? plan.dateBottom : first.y) + plan.insetY +
                        item.lane * (plan.laneHeight + plan.gap);
                    let width = last.x + last.width - first.x - 2 * plan.insetX;
                    let height = heights.get(item.node) ?? 0;
                    if (plan.kind === 'time') {
                        y = plan.timePosition(item.start, item.day, 'y') + plan.insetY;
                        height = Math.max(item.minHeight, pixels(getComputedStyle(item.node).minHeight),
                            plan.timePosition(item.end, item.day, 'y') - plan.insetY - y);
                    } else if (plan.kind === 'timeline') {
                        x = plan.timePosition(item.start, item.day, 'x') + plan.insetX;
                        width = plan.timePosition(item.end, item.day, 'x') - plan.insetX - x;
                    }
                    if (![x, y, width, height].every(Number.isFinite) || width <= 0 || height <= 0) {
                        throw new Error('Scheduler event placement requires finite coordinates and positive dimensions');
                    }
                    write(item.node, { left: `${x}px`, top: `${y}px`, width: `${width}px`,
                        height: `${height}px`, right: 'auto', bottom: 'auto' });
                }

                if (plan.region.dataset.fkSchedulerNow !== undefined) {
                    const minute = attributeNumber(plan.region.dataset.fkSchedulerNow, 'current time');
                    const slot = plan.slots.find(candidate => candidate.day === 0 &&
                        candidate.start <= minute && minute <= candidate.end);
                    const line = plan.region.querySelector<HTMLElement>('[data-fk-scheduler-now-line]');
                    const arrow = plan.region.parentElement?.querySelector<HTMLElement>('[data-fk-scheduler-now-arrow]');
                    if (!slot || !line || !arrow) {
                        throw new Error('Scheduler current time requires a rendered time slot, line and arrow');
                    }
                    for (const marker of [line, arrow]) {
                        const parent = marker.offsetParent;
                        if (!(parent instanceof HTMLElement)) {
                            throw new Error('Scheduler current-time markers require a positioning context');
                        }
                        const markerLocal = coordinates(parent);
                        const first = markerLocal(plan.slots[0].node);
                        const last = markerLocal(plan.slots[plan.slots.length - 1].node);
                        const time = markerLocal(slot.node);
                        const y = time.y + (minute - slot.start) / (slot.end - slot.start) * time.height;
                        write(marker, {
                            left: `${first.x}px`,
                            top: `${y + (marker === arrow ? (markerLocal(line).height - markerLocal(arrow).height) / 2 : 0)}px`,
                            ...(marker === line ? { width: `${last.x + last.width - first.x}px` } : {}),
                        });
                    }
                }
            }
        }

        function fail(error: unknown) {
            if (!disposed) {
                failed = true;
                root.dataset.figmaReady = 'error';
                setPositioningError(error instanceof Error ? error : new Error(String(error)));
            }
        }

        function position() {
            const pendingStyles = [...doc.querySelectorAll<HTMLLinkElement>('link[rel~="stylesheet"][href]')]
                .some(link => !link.disabled && (!link.media || view.matchMedia(link.media).matches) &&
                    (!link.sheet || link.sheet.href !== link.href));
            if (disposed || failed || pendingStyles || doc.fonts.status !== 'loaded' || !root.getBoundingClientRect().width) {
                return;
            }
            try {
                positionThumbs();
                positionEvents();
                if (doc.fonts.status === 'loaded') {
                    positioned = true;
                    root.dataset.figmaReady = 'true';
                } else {
                    root.dataset.figmaReady = positioned ? 'false' : 'pending';
                }
            } catch (error) {
                fail(error);
            }
        }

        function schedule() {
            if (disposed || failed) {
                return;
            }
            root.dataset.figmaReady = positioned ? 'false' : 'pending';
            if (frame === undefined) {
                frame = view.requestAnimationFrame(() => {
                    frame = undefined;
                    position();
                });
            }
        }

        const observed = new Set<Element>();
        const resize = new ResizeObserver(schedule);
        function observeGeometry() {
            const targets = new Set<Element>([root, ...root.querySelectorAll(
                '.k-segmented-control, .k-segmented-control-button, [data-fk-scheduler-region], ' +
                '[data-fk-scheduler-day], [data-fk-scheduler-events], .k-event-title, .k-nav-day',
            )]);
            observed.forEach(node => {
                if (!targets.has(node)) {
                    resize.unobserve(node);
                    observed.delete(node);
                }
            });
            targets.forEach(node => {
                if (!observed.has(node)) {
                    resize.observe(node);
                    observed.add(node);
                }
            });
        }
        const mutation = new MutationObserver(records => {
            // Ignore our own geometry writes, but react to externally changed inline styles.
            if (records.every(record => record.type === 'attributes' && record.attributeName === 'style' &&
                record.target instanceof HTMLElement &&
                writtenStyles.get(record.target) === record.target.getAttribute('style'))) {
                return;
            }
            observeGeometry();
            schedule();
        });
        mutation.observe(root, {
            subtree: true, childList: true, characterData: true, attributes: true,
            attributeFilter: ['class', 'style', 'dir', 'data-fk-scheduler-region', 'data-fk-scheduler-events',
                'data-fk-scheduler-event', 'data-fk-scheduler-day', 'data-fk-scheduler-now-line', 'data-fk-scheduler-now-arrow',
                'data-fk-scheduler-start', 'data-fk-scheduler-end', 'data-fk-scheduler-now',
                'data-fk-scheduler-min-height'],
        });
        const theme = new MutationObserver(schedule);
        for (let ancestor = root.parentElement; ancestor; ancestor = ancestor.parentElement) {
            theme.observe(ancestor, { attributes: true, attributeFilter: ['class', 'style', 'dir'] });
        }
        theme.observe(doc.head, { subtree: true, childList: true, characterData: true, attributes: true });
        doc.fonts.addEventListener('loading', schedule);
        doc.fonts.addEventListener('loadingdone', schedule);
        doc.fonts.addEventListener('loadingerror', fontError);
        root.addEventListener('scroll', schedule, true);
        doc.addEventListener('load', schedule, true);
        doc.addEventListener('error', stylesheetError, true);
        function fontError() {
            fail(new Error('Scheduler positioning could not load its fonts'));
        }
        function stylesheetError(event: Event) {
            if (event.target instanceof HTMLLinkElement && event.target.relList.contains('stylesheet')) {
                fail(new Error(`Scheduler positioning could not load stylesheet: ${event.target.href}`));
            }
        }
        observeGeometry();
        if (doc.fonts.status === 'loaded') {
            position();
        } else {
            void doc.fonts.ready.then(schedule, fail);
        }

        return () => {
            disposed = true;
            if (frame !== undefined) {
                view.cancelAnimationFrame(frame);
            }
            resize.disconnect();
            mutation.disconnect();
            theme.disconnect();
            doc.fonts.removeEventListener('loading', schedule);
            doc.fonts.removeEventListener('loadingdone', schedule);
            doc.fonts.removeEventListener('loadingerror', fontError);
            root.removeEventListener('scroll', schedule, true);
            doc.removeEventListener('load', schedule, true);
            doc.removeEventListener('error', stylesheetError, true);
            originals.forEach((properties, node) => properties.forEach(({ value, priority }, property) =>
                node.style.setProperty(property, value, priority)));
            root.dataset.figmaReady = 'false';
        };
    }, []);

    if (positioningError) {
        throw positioningError;
    }

    return (
        <Page ref={pageRef} name="Scheduler page" gap={96} data-figma-ready="pending">
            <PageHeader name="Header" gap={64}>
                <Frame
                    name="Illustration placeholder"
                    style={{
                        width: 497,
                        height: 266,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <Column
                    name="Header text"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1>Scheduler</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/scheduler">
                        Documentation
                    </a>
                    <p>
                        The Scheduler component manages events and tasks across multiple views,
                        providing customizable features for enhanced planning.
                    </p>
                </Column>
            </PageHeader>

            <Row name="Parts and complete examples" gap={128}>
                <Column name="Parts" gap={64}>
                    <Example label="Scheduler Toolbar">
                        <Frame name="Toolbar viewport" style={{ width: 1037 }}>
                            {renderSchedulerToolbar('Day', 'June 21')}
                        </Frame>
                    </Example>

                    <ComponentSet name="Scheduler Cell" layout="grid" columns={6} gap={32}>
                        {cellVariants.map((variant) => (
                            <Example
                                key={`${variant.type}-${variant.state}`}
                                label={`${variant.type} / ${variant.state}`}
                                style={variant.state === 'Selected'
                                    ? { gridColumn: variant.type === 'Slot' ? 6 : 1, gridRow: 2 }
                                    : undefined}
                            >
                                <SchedulerPart width={160}>
                                    {renderSchedulerCell(variant)}
                                </SchedulerPart>
                            </Example>
                        ))}
                    </ComponentSet>

                    <Column name="Agenda rows" gap={24}>
                        <Example label="Agenda Row / Normal">
                            <SchedulerPart>{renderAgendaRow(false)}</SchedulerPart>
                        </Example>
                        <Example label="Agenda Row / Hover">
                            <SchedulerPart>{renderAgendaRow(true)}</SchedulerPart>
                        </Example>
                    </Column>

                    <LayoutGrid name="Event parts" columns={2} gap={64}>
                        <ComponentSet name="Event Cell" layout="grid" columns={4} gap={32}>
                            {eventStates.flatMap((state) => eventSizes.map((size) => (
                                <Example
                                    key={`${state}-${size}`}
                                    label={`${size} / ${state}`}
                                >
                                    <SchedulerPart>{renderEventCell(state, size)}</SchedulerPart>
                                </Example>
                            )))}
                        </ComponentSet>

                        <ComponentSet name="Button - More Events" gap={32}>
                            {[ 'Normal', 'Hover', 'Focus' ].map((state) => (
                                <Example key={state} label={state}>
                                    {renderMoreEventsButton(state)}
                                </Example>
                            ))}
                        </ComponentSet>
                    </LayoutGrid>

                    <Example label="Scheduler Footer Toolbar">
                        <Frame name="Footer viewport" style={{ width: 1037 }}>
                            {renderSchedulerFooter()}
                        </Frame>
                    </Example>
                </Column>

                <ComponentSet name="Scheduler" layout="grid" columns={2} gap={64}>
                    {schedulerComponents.map((scheduler, index) => (
                        <Example key={scheduler.key} label={`${viewLabels[index]} view`}>
                            {scheduler}
                        </Example>
                    ))}
                </ComponentSet>
            </Row>
        </Page>
    );
}
