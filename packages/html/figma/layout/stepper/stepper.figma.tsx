import { useLayoutEffect, useRef, useState } from 'react';
import { Icon } from '../../../src/icon';
import { ProgressBarNormal } from '../../../src/progressbar';
import { Step, StepList, Stepper } from '../../../src/stepper';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import './stepper.css';

type StepStateName =
    | 'Normal'
    | 'Hover'
    | 'Focus'
    | 'Current'
    | 'Valid'
    | 'Invalid'
    | 'Disabled'
    | 'Current Valid'
    | 'Current Invalid'
    | 'Selected Invalid';

type StepFlags = {
    disabled?: boolean;
    hover?: boolean;
    focus?: boolean;
    current?: boolean;
    valid?: boolean;
    invalid?: boolean;
};

type StepContent = {
    icon?: string;
    text?: string;
    label?: string;
    optionalVisible?: boolean;
    done?: boolean;
    state?: StepStateName;
    focus?: boolean;
};

type StepperExample = {
    orientation: 'Horizontal' | 'Vertical';
    content: string;
    steps: StepContent[];
};

type StepVariantDefinition = {
    mode: 'Default' | 'Done';
    orientation: 'Vertical' | 'Horizontal' | 'N/A';
    icon: 'true' | 'false';
    simpleStep: 'true' | 'false' | 'N/A';
    label: 'true';
    state: StepStateName;
    width: number;
    variant: string;
};

type IndicatorDefinition = {
    mode: 'Default' | 'Done';
    icon: 'true' | 'false' | 'N/A';
    simpleStep: 'true' | 'false' | 'N/A';
    state: StepStateName;
    width: number;
    variant: string;
};

const stateFlags: Record<StepStateName, StepFlags> = {
    Normal: {},
    Hover: { hover: true },
    Focus: { focus: true },
    Current: { current: true },
    Valid: { valid: true },
    Invalid: { invalid: true },
    Disabled: { disabled: true },
    'Current Valid': { current: true, valid: true },
    'Current Invalid': { current: true, invalid: true },
    'Selected Invalid': { current: true, invalid: true },
};

const stateForStep = (step: StepContent): StepStateName => step.state || 'Normal';

const stepIndicatorVariant = (mode: string, icon: string, simpleStep: string, state: string) =>
    `Mode=${mode}, Icon=${icon}, Simple Step=${simpleStep}, State=${state}`;

const stepLabelVariant = (mode: string, state: string) =>
    `Mode=${mode}, State=${state}`;

const stepVariant = (
    mode: string,
    orientation: string,
    icon: string,
    simpleStep: string,
    label: string,
    state: string,
) => `Mode=${mode}, Orientation=${orientation}, Icon=${icon}, Simple Step=${simpleStep}, Label=${label}, State=${state}`;

const stepperExamples: StepperExample[] = [
    {
        orientation: 'Horizontal',
        content: 'Icons Only',
        steps: [
            { icon: 'shopping-cart', done: true },
            { icon: 'map-marker-target', done: true },
            { icon: 'dollar', done: true, state: 'Focus' },
            { icon: 'eye' },
            { icon: 'track-changes-accept-all' },
        ],
    },
    {
        orientation: 'Horizontal',
        content: 'Simple Text',
        steps: [
            { text: '1', done: true },
            { text: '2', done: true },
            { text: '3', done: true, state: 'Focus' },
            { text: '4' },
            { text: '5' },
        ],
    },
    {
        orientation: 'Horizontal',
        content: 'Icons and Labels',
        steps: [
            { icon: 'shopping-cart', label: 'Cart', done: true },
            { icon: 'map-marker-target', label: 'Delivery Address', done: true },
            { icon: 'dollar', label: 'Payment', done: true, state: 'Current', focus: true },
            { icon: 'eye', label: 'Finish Order' },
            { icon: 'track-changes-accept-all', label: 'Preview', optionalVisible: true },
        ],
    },
    {
        orientation: 'Horizontal',
        content: 'Labels Only',
        steps: [
            { label: 'Cart' },
            { label: 'Delivery Address' },
            { label: 'Payment', state: 'Current', focus: true },
            { label: 'Finish Order' },
            { label: 'Preview', optionalVisible: true },
        ],
    },
    {
        orientation: 'Horizontal',
        content: 'Validation',
        steps: [
            { label: 'Cart' },
            { label: 'Delivery Address', state: 'Valid' },
            { label: 'Payment', state: 'Selected Invalid' },
            { label: 'Finish Order' },
            { label: 'Preview', optionalVisible: true },
        ],
    },
    {
        orientation: 'Vertical',
        content: 'Icons Only',
        steps: [
            { icon: 'lock', done: true },
            { icon: 'lock', done: true },
            { icon: 'user', done: true, state: 'Focus' },
            { icon: 'myspace' },
            { icon: 'track-changes' },
        ],
    },
    {
        orientation: 'Vertical',
        content: 'Simple Text',
        steps: [
            { text: '1', done: true },
            { text: '2', done: true },
            { text: '3', done: true, state: 'Focus' },
            { text: '4' },
            { text: '5' },
        ],
    },
    {
        orientation: 'Vertical',
        content: 'Icons and Labels',
        steps: [
            { icon: 'lock', label: 'Account Info', done: true },
            { icon: 'user', label: 'Personal Info', done: true, state: 'Current', focus: true },
            { icon: 'myspace', label: 'Membership' },
            { icon: 'track-changes', label: 'Verification' },
        ],
    },
    {
        orientation: 'Vertical',
        content: 'Labels Only',
        steps: [
            { label: 'Account Info' },
            { label: 'Personal Info', state: 'Current', focus: true },
            { label: 'Membership' },
            { label: 'Verification' },
        ],
    },
];

const indicatorVariants: IndicatorDefinition[] = [
    ...[
        { mode: 'Default', icon: 'true', simpleStep: 'false' },
        { mode: 'Default', icon: 'false', simpleStep: 'true' },
        { mode: 'Done', icon: 'true', simpleStep: 'false' },
        { mode: 'Done', icon: 'false', simpleStep: 'true' },
    ].flatMap(({ mode, icon, simpleStep }) =>
        [ 'Normal', 'Hover', 'Focus', 'Current', 'Disabled' ].map(state => ({
            mode: mode as IndicatorDefinition['mode'],
            icon: icon as IndicatorDefinition['icon'],
            simpleStep: simpleStep as IndicatorDefinition['simpleStep'],
            state: state as StepStateName,
            width: mode === 'Done' && icon === 'true' && state === 'Disabled' ? 32 : 28,
            variant: stepIndicatorVariant(mode, icon, simpleStep, state),
        })),
    ),
    ...[ 'Default', 'Done' ].flatMap(mode =>
        [ 'Valid', 'Invalid' ].map(state => ({
            mode: mode as IndicatorDefinition['mode'],
            icon: 'N/A' as const,
            simpleStep: 'N/A' as const,
            state: state as StepStateName,
            width: 28,
            variant: stepIndicatorVariant(mode, 'N/A', 'N/A', state),
        })),
    ),
];

const stepLabelVariants = [
    { mode: 'Default', state: 'Normal', width: 81 },
    { mode: 'Current', state: 'N/A', width: 82 },
    { mode: 'Default', state: 'Valid', width: 81 },
    { mode: 'Current', state: 'Valid', width: 82 },
    { mode: 'Default', state: 'Invalid', width: 81 },
    { mode: 'Current', state: 'Invalid', width: 82 },
    { mode: 'Default', state: 'Disabled', width: 81 },
].map(item => ({
    ...item,
    variant: stepLabelVariant(item.mode, item.state),
}));

const stepVariantDefinitions: StepVariantDefinition[] = [];

const addStepVariants = (
    mode: StepVariantDefinition['mode'],
    orientation: Exclude<StepVariantDefinition['orientation'], 'N/A'>,
    icon: StepVariantDefinition['icon'],
    simpleStep: StepVariantDefinition['simpleStep'],
    states: StepStateName[],
) => {
    states.forEach(state => {
        stepVariantDefinitions.push({
            mode,
            orientation,
            icon,
            simpleStep,
            label: 'true',
            state,
            width: orientation === 'Vertical' ? 81 : 121,
            variant: stepVariant(mode, orientation, icon, simpleStep, 'true', state),
        });
    });
};

addStepVariants('Default', 'Vertical', 'true', 'false', [ 'Normal', 'Disabled', 'Hover' ]);
addStepVariants('Default', 'Vertical', 'false', 'N/A', [ 'Invalid', 'Valid' ]);
addStepVariants('Default', 'Vertical', 'false', 'true', [ 'Normal', 'Disabled', 'Hover' ]);
addStepVariants('Done', 'Vertical', 'false', 'true', [ 'Normal', 'Disabled', 'Hover', 'Current' ]);
addStepVariants('Done', 'Vertical', 'false', 'N/A', [ 'Current Invalid', 'Invalid', 'Current Valid', 'Valid' ]);
addStepVariants('Done', 'Vertical', 'true', 'false', [ 'Normal', 'Disabled', 'Hover', 'Current' ]);

addStepVariants('Default', 'Horizontal', 'true', 'false', [ 'Normal', 'Disabled', 'Hover' ]);
addStepVariants('Default', 'Horizontal', 'false', 'N/A', [ 'Valid', 'Invalid' ]);
addStepVariants('Done', 'Horizontal', 'true', 'false', [ 'Normal', 'Current', 'Hover', 'Disabled' ]);
addStepVariants('Default', 'Horizontal', 'false', 'true', [ 'Normal', 'Disabled', 'Hover' ]);
addStepVariants('Done', 'Horizontal', 'false', 'true', [ 'Normal', 'Current', 'Hover', 'Disabled' ]);
addStepVariants('Done', 'Horizontal', 'false', 'N/A', [ 'Valid', 'Current Valid', 'Invalid', 'Current Invalid' ]);

[
    [ 'Normal', 105 ],
    [ 'Valid', 105 ],
    [ 'Current Valid', 106 ],
    [ 'Selected Invalid', 106 ],
    [ 'Invalid', 105 ],
    [ 'Disabled', 105 ],
    [ 'Current', 106 ],
].forEach(([state, width]) => {
    const variantState = String(state) as StepStateName;
    stepVariantDefinitions.push({
        mode: 'Default',
        orientation: 'N/A',
        icon: 'false',
        simpleStep: 'false',
        label: 'true',
        state: variantState,
        width: Number(width),
        variant: stepVariant('Default', 'N/A', 'false', 'false', 'true', variantState),
    });
});

function activeStepIndex(steps: StepContent[], variant: string) {
    const index = steps.findIndex(step => {
        const flags = stateFlags[stateForStep(step)];
        return flags.current || flags.focus || step.focus;
    });
    if (index < 0) {
        throw new Error(`Stepper example ${variant} needs a current or focused step`);
    }
    return index;
}

function nestedStepVariant(step: StepContent, orientation: StepperExample['orientation']) {
    const state = stateForStep(step);
    const hasIndicator = Boolean(step.icon || step.text);
    const stepOrientation = hasIndicator
        ? orientation === 'Horizontal' ? 'Vertical' : 'Horizontal'
        : 'N/A';
    return stepVariant(
        step.done ? 'Done' : 'Default',
        stepOrientation,
        step.icon ? 'true' : 'false',
        step.text ? 'true' : 'false',
        step.label ? 'true' : 'false',
        state,
    );
}

function StepperExampleView({ example }: { example: StepperExample }) {
    const variant = `Orientation=${example.orientation}, Content=${example.content}`;
    const isVertical = example.orientation === 'Vertical';
    const currentIndex = activeStepIndex(example.steps, variant);

    return (
        <Example label={variant} gap={12}>
            <Stepper
                data-figma-name="Stepper"
                data-figma-component="Stepper"
                data-figma-variant={variant}
                style={{
                    display: 'grid',
                    ...(isVertical
                        ? {
                            height: 392,
                            gridTemplateRows: `repeat(${example.steps.length}, minmax(0, 1fr))`,
                        }
                        : {
                            width: 800,
                            gridTemplateColumns: `repeat(${example.steps.length * 2}, minmax(0, 1fr))`,
                        }),
                }}
            >
                <StepList
                    orientation={isVertical ? 'vertical' : 'horizontal'}
                    data-figma-name="Steps"
                    style={isVertical
                        ? { gridRow: '1 / -1', justifyContent: 'space-between' }
                        : { gridColumn: '1 / -1', gridRow: '1' }}
                >
                    {example.steps.map((step, index) => {
                        const state = stateForStep(step);
                        const flags = stateFlags[state];
                        const hasLabel = Boolean(step.label);
                        const hasOptional = hasLabel;
                        return (
                            <Step
                                key={`${variant}-${index}`}
                                data-figma-name="Step"
                                data-figma-instance={hasLabel ? 'Step' : undefined}
                                data-figma-instance-variant={hasLabel
                                    ? nestedStepVariant(step, example.orientation)
                                    : undefined}
                                data-stepper-hide-optional={hasOptional && !step.optionalVisible ? '' : undefined}
                                first={index === 0}
                                last={index === example.steps.length - 1}
                                done={step.done}
                                icon={step.icon}
                                text={step.text}
                                label={step.label}
                                optional={hasOptional}
                                {...flags}
                                focus={step.focus || flags.focus}
                                style={isVertical
                                    ? { maxHeight: `${100 / example.steps.length}%` }
                                    : { maxWidth: `${100 / example.steps.length}%` }}
                            />
                        );
                    })}
                </StepList>
                <ProgressBarNormal
                    data-figma-name="Progress Bar"
                    label={false}
                    value={String(100 * currentIndex / (example.steps.length - 1))}
                    style={isVertical ? undefined : { gridColumn: '2 / -2' }}
                    {...(isVertical ? { orientation: 'vertical' as const, reverse: true } : {})}
                />
            </Stepper>
        </Example>
    );
}

function renderIndicator(definition: IndicatorDefinition) {
    const icon = definition.state === 'Valid'
        ? 'check'
        : definition.state === 'Invalid'
            ? 'info-circle'
            : definition.icon === 'true'
                ? 'shopping-cart'
                : undefined;
    const text = definition.simpleStep === 'true' ? '1' : undefined;

    return (
        <Example key={definition.variant} label={definition.state} gap={8}>
            <Frame
                name={definition.variant}
                data-figma-component="Step Indicator"
                data-figma-component-part=".k-step-indicator"
                data-figma-variant={definition.variant}
                style={{ width: definition.width }}
            >
                <Stepper>
                    <StepList>
                        <Step
                            data-figma-name="Step Indicator"
                            done={definition.mode === 'Done'}
                            icon={icon}
                            text={text}
                            {...stateFlags[definition.state]}
                        />
                    </StepList>
                </Stepper>
            </Frame>
        </Example>
    );
}

function renderStepLabel(definition: (typeof stepLabelVariants)[number]) {
    const state = definition.state as StepStateName;

    return (
        <Example key={definition.variant} label={definition.variant} gap={8}>
            <Frame
                name={definition.variant}
                data-figma-component="Step Label"
                data-figma-component-part=".k-step-label"
                data-figma-variant={definition.variant}
                style={{ width: definition.width }}
            >
                <Stepper>
                    <StepList>
                        <Step
                            data-figma-name="Step Label"
                            data-stepper-hide-indicator=""
                            data-stepper-hide-optional=""
                            text="1"
                            label="Step Label"
                            optional
                            current={definition.mode === 'Current'}
                            {...stateFlags[state]}
                        />
                    </StepList>
                </Stepper>
            </Frame>
        </Example>
    );
}

function stepGroupName(definition: StepVariantDefinition) {
    if (definition.orientation === 'N/A') {
        return 'Label only';
    }
    const content = definition.icon === 'true'
        ? 'Icon'
        : definition.simpleStep === 'true'
            ? 'Simple text'
            : 'Validation';
    return `${definition.mode} / ${definition.orientation} / ${content}`;
}

function stepGroups(orientation: StepVariantDefinition['orientation']) {
    const groups = new Map<string, StepVariantDefinition[]>();
    stepVariantDefinitions
        .filter(definition => definition.orientation === orientation)
        .forEach(definition => {
            const name = stepGroupName(definition);
            groups.set(name, [ ...(groups.get(name) || []), definition ]);
        });
    return [ ...groups.entries() ];
}

function visibleStateName(state: StepStateName) {
    return {
        Valid: 'Success',
        Invalid: 'Error',
        'Current Valid': 'Current Success',
        'Current Invalid': 'Current Error',
        'Selected Invalid': 'Selected Error',
    }[state] || state;
}

function renderStepVariant(definition: StepVariantDefinition) {
    const labelOnly = definition.orientation === 'N/A';
    const validation = definition.orientation !== 'N/A' &&
        (definition.state.endsWith('Invalid') || definition.state.endsWith('Valid'));
    const icon = validation
        ? definition.state.endsWith('Valid') ? 'check' : 'info-circle'
        : definition.icon === 'true' ? 'shopping-cart' : undefined;
    const text = definition.simpleStep === 'true' ? '1' : undefined;
    const listOrientation = definition.orientation === 'Vertical'
        ? 'horizontal'
        : definition.orientation === 'Horizontal' ? 'vertical' : 'horizontal';

    return (
        <Example key={definition.variant} label={visibleStateName(definition.state)} gap={8}>
            <Frame
                name={definition.variant}
                layout="row"
                data-figma-name={definition.variant}
                style={{ width: definition.width }}
            >
                <Stepper>
                    <StepList orientation={listOrientation}>
                        <Step
                            data-figma-name="Step"
                            data-figma-component="Step"
                            data-figma-variant={definition.variant}
                            data-stepper-hide-optional=""
                            done={definition.mode === 'Done'}
                            icon={icon}
                            text={text}
                            label="Step Label"
                            optional
                            showValidationIcon={validation ? false : undefined}
                            {...stateFlags[definition.state]}
                            focus={labelOnly && definition.state === 'Current'}
                            style={labelOnly ? { maxWidth: '100%' } : undefined}
                        />
                    </StepList>
                </Stepper>
            </Frame>
        </Example>
    );
}

function stepperAnchors(owner: HTMLElement, view: Window) {
    const name = owner.dataset.figmaVariant || 'Stepper';
    const lists = owner.querySelectorAll<HTMLElement>('.k-step-list');
    const bars = owner.querySelectorAll<HTMLElement>('.k-progressbar');
    if (!owner.classList.contains('k-stepper') || lists.length !== 1 || bars.length !== 1) {
        throw new Error(`${name}: marked Stepper needs exactly one native step list and progress bar`);
    }

    const list = lists[0];
    const bar = bars[0];
    const vertical = list.classList.contains('k-step-list-vertical');
    if (vertical !== bar.classList.contains('k-progressbar-vertical')) {
        throw new Error(`${name}: Stepper and progress bar orientations must match`);
    }

    const steps = [ ...list.querySelectorAll<HTMLElement>('.k-step') ];
    let active = steps.filter(step => step.classList.contains('k-step-current'));
    if (!active.length) {
        active = steps.filter(step => step.classList.contains('k-focus'));
    }
    if (steps.length < 2 || active.length !== 1) {
        throw new Error(`${name}: Stepper needs at least two steps and exactly one current or focused step`);
    }

    const bounds = owner.getBoundingClientRect();
    const style = view.getComputedStyle(owner);
    const width = Number.parseFloat(style.width);
    const height = Number.parseFloat(style.height);
    const borderLeft = Number.parseFloat(style.borderLeftWidth);
    const borderTop = Number.parseFloat(style.borderTopWidth);
    const scaleX = bounds.width / width;
    const scaleY = bounds.height / height;
    if (style.boxSizing !== 'border-box' ||
        ![ width, height, borderLeft, borderTop, scaleX, scaleY ].every(Number.isFinite) ||
        width <= 0 || height <= 0 || scaleX <= 0 || scaleY <= 0) {
        throw new Error(`${name}: Stepper must have a measurable native border box`);
    }

    const anchors = steps.map(step => {
        const target = step.querySelector<HTMLElement>('.k-step-indicator') ||
            step.querySelector<HTMLElement>('.k-step-link');
        const box = target?.getBoundingClientRect();
        if (!box || box.width <= 0 || box.height <= 0) {
            throw new Error(`${name}: every step needs a measurable native indicator or link`);
        }
        return {
            x: ((box.left + box.right) / 2 - bounds.left) / scaleX - borderLeft,
            y: ((box.top + box.bottom) / 2 - bounds.top) / scaleY - borderTop,
        };
    });

    const first = anchors[0];
    const last = anchors[anchors.length - 1];
    const current = anchors[steps.indexOf(active[0])];
    const axis = vertical ? 'y' : 'x';
    const distance = last[axis] - first[axis];
    const value = 100 * (current[axis] - first[axis]) / distance;
    if (!Number.isFinite(value) || distance === 0 || value < 0 || value > 100) {
        throw new Error(`${name}: the current step must lie between distinct first and last step centers`);
    }

    return { bar, vertical, first, last, distance, value, scaleX, scaleY };
}

export default function StepperFigmaPage() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [positioningError, setPositioningError] = useState<Error | null>(null);

    useLayoutEffect(() => {
        const page = pageRef.current;
        if (!page) {
            throw new Error('Stepper positioning requires its mounted page');
        }
        const root = page;
        const doc = root.ownerDocument;
        const browser = doc.defaultView;
        if (!browser) {
            throw new Error('Stepper positioning requires a browser window');
        }
        const view = browser;
        let disposed = false;
        let failed = false;
        let positioned = false;
        let frame: number | undefined;
        root.dataset.figmaReady = 'pending';
        const originals = new Map<HTMLElement, Map<string, { value: string; priority: string }>>();
        const writtenStyles = new Map<HTMLElement, string | null>();
        const originalAriaValues = new Map<HTMLElement, string | null>();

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

        function positionConnectors() {
            const owners = root.querySelectorAll<HTMLElement>(
                '[data-figma-component="Stepper"][data-figma-variant]',
            );
            if (owners.length !== stepperExamples.length) {
                throw new Error(`Expected ${stepperExamples.length} full Stepper examples, found ${owners.length}`);
            }

            owners.forEach(owner => {
                if (!owner.getClientRects().length) {
                    return;
                }
                const geometry = stepperAnchors(owner, view);
                const { bar, vertical, first, last, distance, value, scaleX, scaleY } = geometry;
                write(bar, {
                    position: 'absolute',
                    'grid-column': 'auto',
                    'grid-row': 'auto',
                    inset: 'auto',
                });
                if (bar.offsetParent !== owner) {
                    throw new Error(`${owner.dataset.figmaVariant}: the Stepper must position its connector`);
                }
                const barBounds = bar.getBoundingClientRect();
                const thickness = vertical ? barBounds.width / scaleX : barBounds.height / scaleY;
                if (!Number.isFinite(thickness) || thickness <= 0) {
                    throw new Error(`${owner.dataset.figmaVariant}: native connector thickness must be measurable`);
                }
                write(bar, {
                    left: `${vertical ? first.x - thickness / 2 : Math.min(first.x, last.x)}px`,
                    top: `${vertical ? Math.min(first.y, last.y) : first.y - thickness / 2}px`,
                    [vertical ? 'height' : 'width']: `${Math.abs(distance)}px`,
                    '--kendo-progressbar-value': String(value),
                });
                const valueElement = bar.querySelector<HTMLElement>('.k-progressbar-value');
                if (!valueElement) {
                    throw new Error(`${owner.dataset.figmaVariant}: native connector needs its progress value`);
                }
                if (!originalAriaValues.has(bar)) {
                    originalAriaValues.set(bar, bar.getAttribute('aria-valuenow'));
                }
                bar.setAttribute('aria-valuenow', String(value));
            });
        }

        function fail(error: unknown) {
            if (!disposed) {
                failed = true;
                root.dataset.figmaReady = 'error';
                setPositioningError(error instanceof Error ? error : new Error(String(error)));
            }
        }

        function position() {
            const pendingStyles = [ ...doc.querySelectorAll<HTMLLinkElement>('link[rel~="stylesheet"][href]') ]
                .some(link => !link.disabled && (!link.media || view.matchMedia(link.media).matches) &&
                    (!link.sheet || link.sheet.href !== link.href));
            if (disposed || failed || pendingStyles || doc.fonts.status !== 'loaded' ||
                !root.getBoundingClientRect().width) {
                return;
            }
            try {
                positionConnectors();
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
            const targets = new Set<Element>([
                root,
                ...root.querySelectorAll(
                    '[data-figma-component="Stepper"][data-figma-variant], .k-step-list, .k-step, ' +
                    '.k-step-indicator, .k-step-link, .k-progressbar',
                ),
            ]);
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
            if (records.every(record => record.type === 'attributes' && record.attributeName === 'style' &&
                record.target instanceof HTMLElement &&
                writtenStyles.get(record.target) === record.target.getAttribute('style'))) {
                return;
            }
            observeGeometry();
            schedule();
        });
        mutation.observe(root, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: [ 'class', 'style', 'dir' ],
        });
        const theme = new MutationObserver(schedule);
        for (let ancestor = root.parentElement; ancestor; ancestor = ancestor.parentElement) {
            theme.observe(ancestor, { attributes: true, attributeFilter: [ 'class', 'style', 'dir' ] });
        }
        theme.observe(doc.head, { subtree: true, childList: true, characterData: true, attributes: true });

        doc.fonts.addEventListener('loading', schedule);
        doc.fonts.addEventListener('loadingdone', schedule);
        doc.fonts.addEventListener('loadingerror', fontError);
        doc.addEventListener('load', schedule, true);
        doc.addEventListener('error', stylesheetError, true);

        function fontError() {
            fail(new Error('Stepper positioning could not load its fonts'));
        }

        function stylesheetError(event: Event) {
            if (event.target instanceof HTMLLinkElement && event.target.relList.contains('stylesheet')) {
                fail(new Error(`Stepper positioning could not load stylesheet: ${event.target.href}`));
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
            doc.removeEventListener('load', schedule, true);
            doc.removeEventListener('error', stylesheetError, true);
            originals.forEach((properties, node) => properties.forEach(({ value, priority }, property) =>
                node.style.setProperty(property, value, priority)));
            originalAriaValues.forEach((value, node) => {
                if (value === null) {
                    node.removeAttribute('aria-valuenow');
                } else {
                    node.setAttribute('aria-valuenow', value);
                }
            });
            root.dataset.figmaReady = 'false';
        };
    }, []);

    if (positioningError) {
        throw positioningError;
    }

    return (
        <Page
            ref={pageRef}
            name="Stepper page"
            gap={96}
            data-stepper-page=""
            data-figma-ready="pending"
        >
            <PageHeader
                name="Figma Header"
                data-figma-sizing="hug,hug"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="components-stepper-schematic"
                            data-figma-fill="--kendo-color-base"
                            data-figma-sizing="fixed,fixed"
                            aria-hidden="true"
                            style={{
                                width: 496.923,
                                height: 266,
                                boxSizing: 'border-box',
                                borderRadius: 24,
                                background: 'var(--kendo-color-base)',
                            }}
                        />
                        <Column
                            name="Header Text"
                            data-figma-color="--kendo-color-on-app-surface"
                            data-figma-sizing="fixed,hug"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1 data-figma-name="Title">Stepper</h1>
                            <Row
                                name="Documentation"
                                data-figma-color="--kendo-color-secondary"
                                data-figma-sizing="hug,hug"
                                align="center"
                                gap={8}
                                style={{ fontSize: 20, textTransform: 'uppercase' }}
                            >
                                <Icon icon="hyperlink-open" size="small" variant="outline" data-figma-name="Icon" />
                                <span data-figma-name="Label" data-figma-text="Documentation">Documentation</span>
                            </Row>
                            <p data-figma-name="Description">
                                The Stepper component navigates users through complex workflows by breaking them down into simple steps.
                            </p>
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        data-figma-stroke="--kendo-color-border-alt 50%"
                        data-figma-stroke-weight={2}
                        data-figma-stretch=""
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                        }}
                    />
                </Column>
            </PageHeader>

            <ComponentSet name="Stepper" layout="grid" columns={2} gap={48} padding={32}>
                {stepperExamples.map(example => (
                    <StepperExampleView
                        key={`${example.orientation}-${example.content}`}
                        example={example}
                    />
                ))}
            </ComponentSet>

            <ComponentSet name="Step Indicator" layout="grid" columns={6} gap={24} padding={32}>
                {[
                    ...new Set(indicatorVariants.map(definition =>
                        `${definition.mode} / ${definition.icon === 'true'
                            ? 'Icon'
                            : definition.simpleStep === 'true' ? 'Simple text' : 'Validation'}`)),
                ].map(group => (
                    <Example key={group} label={group} gap={12}>
                        <Column gap={12}>
                            {indicatorVariants
                                .filter(definition => `${definition.mode} / ${definition.icon === 'true'
                                    ? 'Icon'
                                    : definition.simpleStep === 'true' ? 'Simple text' : 'Validation'}` === group)
                                .map(renderIndicator)}
                        </Column>
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet name="Step Label" layout="grid" columns={4} gap={24} padding={32}>
                {stepLabelVariants.map(renderStepLabel)}
            </ComponentSet>

            <ComponentSet name="Step" layout="column" gap={48} padding={32}>
                {(['Vertical', 'Horizontal', 'N/A'] as const).map(orientation => {
                    const groups = stepGroups(orientation);
                    const name = orientation === 'N/A' ? 'Label only' : orientation;
                    return (
                        <Example key={orientation} label={name} gap={16}>
                            <LayoutGrid
                                name={`${name} Step variants`}
                                columns={Math.max(1, Math.min(6, groups.length))}
                                gap={24}
                            >
                                {groups.map(([group, definitions]) => (
                                    <Example key={group} label={group} gap={12}>
                                        <Column gap={12}>
                                            {definitions.map(renderStepVariant)}
                                        </Column>
                                    </Example>
                                ))}
                            </LayoutGrid>
                        </Example>
                    );
                })}
            </ComponentSet>
        </Page>
    );
}
