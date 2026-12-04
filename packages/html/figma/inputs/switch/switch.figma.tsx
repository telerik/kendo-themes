import { Switch } from '../../../src/switch';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader } from '../../shared/layout';

const sizes = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
] as const;

const modes = [
    { checked: false, label: 'Switch OFF' },
    { checked: true, label: 'Switch ON' },
] as const;

const states = [
    { value: 'normal', label: 'Normal' },
    { value: 'hover', label: 'Hover' },
    { value: 'focus', label: 'Focus' },
    { value: 'disabled', label: 'Disabled' },
] as const;

function SwitchVariant({
    size,
    mode,
    state,
}: {
    size: (typeof sizes)[number];
    mode: (typeof modes)[number];
    state: (typeof states)[number];
}) {
    const variant = `Size=${size.label}, Mode=${mode.label}, State=${state.label}`;
    const accessibleName = `Switch ${size.label}, ${mode.checked ? 'on' : 'off'}, ${state.label.toLowerCase()}`;

    return (
        <Example label={state.label} gap={12}>
            <Switch
                data-figma-component="Switch"
                data-figma-variant={variant}
                size={size.value}
                checked={mode.checked}
                onLabel={mode.checked ? 'On' : undefined}
                offLabel={mode.checked ? undefined : 'Off'}
                hover={state.value === 'hover'}
                focus={state.value === 'focus'}
                disabled={state.value === 'disabled'}
                aria-label={accessibleName}
            />
        </Example>
    );
}

function SwitchSizeMatrix({ size }: { size: (typeof sizes)[number] }) {
    return (
        <Example
            label={size.label}
            layout="grid"
            columns="subgrid"
            gap={16}
        >
            <LayoutGrid name={`${size.label} Switch modes`} columns="subgrid" gap={32} align="start">
                {modes.map(mode => (
                    <Example
                        key={mode.label}
                        label={mode.label}
                        layout="grid"
                        columns="subgrid"
                        columnSpan={states.length}
                        gap={16}
                    >
                        <LayoutGrid
                            name={`${size.label} ${mode.label} states`}
                            columns="subgrid"
                            gap={24}
                            align="center"
                            style={{ columnGap: 24 }}
                        >
                            {states.map(state => (
                                <SwitchVariant key={state.label} size={size} mode={mode} state={state} />
                            ))}
                        </LayoutGrid>
                    </Example>
                ))}
            </LayoutGrid>
        </Example>
    );
}

function SwitchSchematicPlaceholder() {
    return (
        <Frame
            name="Switch schematic placeholder"
            aria-hidden="true"
            data-figma-fill="--kendo-color-base"
            style={{
                width: 496.923,
                height: 266,
                borderRadius: 24,
                background: 'var(--kendo-color-base)',
            }}
        />
    );
}

function SwitchHeaderDocumentation() {
    return (
        <a
            href="https://www.telerik.com/kendo-react-ui/components/inputs/switch/"
            data-figma-name="Documentation"
            data-figma-color="--kendo-color-secondary"
            data-figma-sizing="hug,hug"
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                height: 28,
                fontSize: 20,
                lineHeight: 1.42,
                textTransform: 'uppercase',
                textDecoration: 'underline',
                color: 'var(--kendo-color-secondary)',
            }}
        >
            <Icon icon="hyperlink-open" data-figma-name="Icon" aria-hidden="true" style={{ width: 24, height: 24 }} />
            <span data-figma-name="Label">Documentation</span>
        </a>
    );
}

export default function SwitchFigmaPage() {
    return (
        <Page name="Switch page" gap={96}>
            <PageHeader name="Figma Header" gap={64} style={{ paddingBottom: 0, borderBottom: 0 }}>
                <SwitchSchematicPlaceholder />
                <Column
                    name="Header Text"
                    gap={24}
                    data-figma-color="--kendo-color-on-app-surface"
                    data-figma-sizing="fixed,hug"
                    style={{
                        width: 1050,
                        fontFamily: 'Roboto, Inter, system-ui, sans-serif',
                        color: 'var(--kendo-color-on-app-surface)',
                    }}
                >
                    <h1 data-figma-name="Title">Switch</h1>
                    <SwitchHeaderDocumentation />
                    <p data-figma-name="Description">
                        Switches display a couple of exclusive choices so that users can toggle the state of an item on and off.
                    </p>
                </Column>
            </PageHeader>

            <Frame
                name="Figma Separator"
                data-figma-stroke="--kendo-color-border-alt 50%"
                data-figma-stroke-weight="2"
                data-figma-stretch=""
                style={{
                    width: '100%',
                    height: 2,
                    flex: 'none',
                    background: 'var(--kendo-color-border-alt)',
                    opacity: 0.5,
                }}
            />

            <ComponentSet
                name="Switch"
                layout="grid"
                columns={modes.length * states.length}
                gap={32}
            >
                {sizes.map(size => (
                    <SwitchSizeMatrix key={size.value} size={size} />
                ))}
            </ComponentSet>
        </Page>
    );
}
