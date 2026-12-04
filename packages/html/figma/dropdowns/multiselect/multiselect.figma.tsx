import './multiselect.css';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader } from '../../shared/layout';
import {
    BaseMultiSelectExample,
    ClearButtonExample,
    MultiSelectExample,
    multiSelectFillModes,
    multiSelectSizes,
    multiSelectStates,
} from './multiselect-examples';

function MultiSelectHeader() {
    return (
        <Column name="Header and separator" gap={32}>
            <PageHeader name="Figma Header" gap={64} style={{ paddingBottom: 0, borderBottom: 0 }}>
                <Frame
                    name="Schematic / MultiSelect"
                    aria-hidden="true"
                    data-figma-fill="--kendo-color-base"
                    style={{
                        width: 496.923,
                        height: 266,
                        boxSizing: 'border-box',
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <Column
                    name="_Base Figma Header"
                    data-figma-instance="_Base Figma Header"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1 data-figma-name="Title">MultiSelect</h1>
                    <a
                        data-figma-name="Link"
                        data-figma-instance="Link"
                        href="https://www.telerik.com/kendo-react-ui/components/dropdowns/multiselect"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            width: 'fit-content',
                            textDecoration: 'underline',
                        }}
                    >
                        <Icon
                            icon="hyperlink-open"
                            size="small"
                            data-figma-name="hyperlink-open"
                            data-figma-instance="hyperlink-open"
                            data-figma-instance-variant="Style=Outline"
                            data-figma-swap="Instance"
                        />
                        <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                            DOCUMENTATION
                        </span>
                    </a>
                    <p data-figma-name="Description">
                        MultiSelect components allow you to make single or multiple selections from a list of options.
                    </p>
                </Column>
            </PageHeader>
            <Frame
                name="Figma Separator"
                data-figma-instance="Figma Separator"
                data-figma-stroke="--kendo-color-border-alt 50%"
                data-figma-stroke-weight="2"
                data-figma-stretch=""
                style={{
                    width: '100%',
                    height: 2,
                    background: 'var(--kendo-color-border-alt)',
                    opacity: 0.5,
                }}
            />
        </Column>
    );
}

export default function MultiSelectFigmaPage() {
    return (
        <Page name="MultiSelect page" gap={96}>
            <MultiSelectHeader />

            <ComponentSet
                name="MultiSelect"
                layout="grid"
                columns={multiSelectFillModes.length}
                gap={40}
                padding={24}
                style={{ columnGap: 24 }}
            >
                {multiSelectSizes.map(size => (
                    <Frame
                        key={size.label}
                        name={`Size=${size.label}`}
                        layout="grid"
                        columns="subgrid"
                        gap={20}
                    >
                        <Frame name={`${size.label} heading`} columnSpan={multiSelectFillModes.length} gap={0}>
                            <h2
                                data-figma-name={`Size=${size.label}`}
                                style={{ margin: 0, fontSize: 24, fontWeight: 600, lineHeight: 1.25 }}
                            >
                                {size.label}
                            </h2>
                        </Frame>
                        <LayoutGrid
                            name={`${size.label} states`}
                            columns="subgrid"
                            gap={24}
                            style={{ justifyItems: 'start' }}
                        >
                            {multiSelectStates.map(state => (
                                <LayoutGrid
                                    key={`${size.label}-${state}`}
                                    name={`${size.label} / ${state}`}
                                    columns="subgrid"
                                    gap={24}
                                    align="start"
                                    style={{ justifyItems: 'start' }}
                                >
                                    {multiSelectFillModes.map(fillMode => (
                                        <Example
                                            key={`${size.label}-${fillMode.label}-${state}`}
                                            label={`${fillMode.label} / ${state}`}
                                        >
                                            <MultiSelectExample size={size} fillMode={fillMode} state={state} />
                                        </Example>
                                    ))}
                                </LayoutGrid>
                            ))}
                        </LayoutGrid>
                    </Frame>
                ))}
            </ComponentSet>

            <ComponentSet name="Clear Button" layout="row" gap={40} padding={24}>
                {(['Normal', 'Hover'] as const).map(state => (
                    <Example key={state} label={`State=${state}`}>
                        <ClearButtonExample state={state} />
                    </Example>
                ))}
            </ComponentSet>

            <Frame name="Base MultiSelect examples" layout="row" gap={32} align="start">
                {multiSelectSizes.map(size => (
                    <Example key={size.label} label={`_Base MultiSelect / Size=${size.label}`}>
                        <BaseMultiSelectExample size={size} />
                    </Example>
                ))}
            </Frame>
        </Page>
    );
}
