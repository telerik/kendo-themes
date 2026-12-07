import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import {
    BaseDateInputExample,
    dateInputFillModes,
    dateInputSizes,
    dateInputStates,
    DateInputExample,
} from './date-input-examples';

const description = 'The DateInput component presents a text input field that allows the user to type a date in a specific format.';

export default function DateInputFigmaPage() {
    return (
        <Page name="DateInput page" gap={64}>
            <Column name="Header and separator" gap={32}>
                <PageHeader name="Figma Header" gap={64} style={{ paddingBottom: 0, borderBottom: 0 }}>
                    <Column
                        name="_Base Figma Header"
                        data-figma-instance="_Base Figma Header"
                        gap={24}
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">DateInput</h1>
                        <a
                            data-figma-name="Link"
                            data-figma-instance="Link"
                            href="https://www.telerik.com/kendo-react-ui/components/dateinputs/dateinput"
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
                        <p data-figma-name="Description">{description}</p>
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

            <ComponentSet name="DateInput" layout="column" gap={32} padding={24}>
                {dateInputSizes.map((size) => (
                    <Example key={size.value} label={size.label} gap={16}>
                        <LayoutGrid name={`${size.label} fill modes`} columns={3} gap={24} align="start">
                            {dateInputFillModes.map((fillMode) => (
                                <Example
                                    key={fillMode.value}
                                    label={`${size.label} ${fillMode.label} Input`}
                                    gap={10}
                                >
                                    {dateInputStates.map((state) => (
                                        <Row
                                            key={state.label}
                                            name={`${state.label} state`}
                                            gap={12}
                                            align="center"
                                        >
                                            <span
                                                data-figma-name="State"
                                                style={{ width: 96, flex: '0 0 auto', textAlign: 'right' }}
                                            >
                                                {state.label}
                                            </span>
                                            <DateInputExample size={size} fillMode={fillMode} state={state} />
                                        </Row>
                                    ))}
                                </Example>
                            ))}
                        </LayoutGrid>
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet name="_Base DateInput" layout="row" gap={32}>
                {dateInputSizes.map((size) => (
                    <Example key={size.value} label={size.label}>
                        <BaseDateInputExample size={size} />
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
