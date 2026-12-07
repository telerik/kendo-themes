import { ExpansionPanel } from '../../../src/expansion-panel';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

const sampleContent = 'This Is Just A Quick Example Text To Build On The Expansion Panel To Make Up The Bulk Of The Panel Content.';

const types = [
    { label: 'Collapsed', expanded: false },
    { label: 'Expanded', expanded: true },
] as const;

const states = [
    { label: 'Normal', props: {} },
    { label: 'Hover', props: { hover: true } },
    { label: 'Focus', props: { focus: true } },
    { label: 'Disabled', props: { disabled: true } },
] as const;

function content() {
    return <span>{sampleContent}</span>;
}

function publicPanel(type: typeof types[number], state: typeof states[number]) {
    return (
        <ExpansionPanel
            data-figma-component="ExpansionPanel"
            data-figma-variant={`Type=${type.label}, State=${state.label}`}
            expanded={type.expanded}
            title="Title"
            subtitle="Subtitle"
            style={{ width: 600 }}
            {...state.props}
        >
            {content()}
        </ExpansionPanel>
    );
}

function basePanel(type: typeof types[number]) {
    return (
        <ExpansionPanel
            data-figma-component="_Base ExpansionPanel"
            data-figma-variant={`Type=${type.label}`}
            data-figma-name="_Base ExpansionPanel"
            expanded={type.expanded}
            title="Title"
            subtitle="Subtitle"
            style={{ width: 600 }}
        >
            {content()}
        </ExpansionPanel>
    );
}

function groupPanels() {
    return [ 'Expanded', 'Collapsed', 'Collapsed', 'Collapsed' ].map((type, index) => (
        <ExpansionPanel
            key={`group-${index}`}
            data-figma-instance="ExpansionPanel"
            data-figma-instance-variant={`Type=${type}, State=Normal`}
            data-figma-name={index === 0 ? 'Expanded Panel' : 'ExpansionPanel'}
            expanded={type === 'Expanded'}
            title="Title"
            subtitle="Subtitle"
        >
            {content()}
        </ExpansionPanel>
    ));
}

export default function ExpansionPanelFigmaPage() {
    return (
        <Page name="ExpansionPanel page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Frame
                        name="ExpansionPanel schematic"
                        data-figma-fill="--kendo-color-base"
                        data-figma-sizing="fixed,fixed"
                        aria-hidden="true"
                        style={{
                            width: 496.923,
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
                        <h1 data-figma-name="Title">ExpansionPanel</h1>
                        <p data-figma-name="Description">
                            ExpansionPanels are UI elements that display expandable/collapsible content.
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
                        background: 'var(--kendo-color-border-alt)',
                        opacity: 0.5,
                    }}
                />
            </Column>

            <Column name="ExpansionPanel examples" gap={48}>
                <Row name="Public variants and group" gap={64} align="start">
                    <ComponentSet name="ExpansionPanel" layout="grid" columns={2} gap={32} padding={24}>
                        {types.map((type) => (
                            <Example key={type.label} label={type.label} gap={16}>
                                <Column gap={20}>
                                    {states.map((state) => (
                                        <Example key={state.label} label={state.label}>
                                            {publicPanel(type, state)}
                                        </Example>
                                    ))}
                                </Column>
                            </Example>
                        ))}
                    </ComponentSet>
                    <Example label="Group" style={{ width: 600 }}>
                        <div
                            data-figma-component="Expansion Panel Group"
                            data-figma-name="Expansion Panel Group"
                            style={{ width: 600 }}
                        >
                            {groupPanels()}
                        </div>
                    </Example>
                </Row>

                <ComponentSet name="_Base ExpansionPanel" layout="row" gap={48} padding={24}>
                    {types.map((type) => (
                        <Example key={type.label} label={type.label}>
                            {basePanel(type)}
                        </Example>
                    ))}
                </ComponentSet>
            </Column>
        </Page>
    );
}
