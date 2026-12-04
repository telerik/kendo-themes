import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import {
    configurationItems,
    ConfigurationItemVariant,
    FilterGroupVariant,
    StandaloneFilterExample,
} from './filter-examples';

const filterGroupStates = ['Normal', 'Focus'] as const;

export default function FilterFigmaPage() {
    return (
        <Page name="Filter page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader name="Figma Header" gap={64} style={{ paddingBottom: 0, borderBottom: 0 }}>
                    <Frame
                        name="Filter schematic placeholder"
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
                        <h1 data-figma-name="Title">Filter</h1>
                        <a
                            data-figma-name="Link"
                            data-figma-instance="Link"
                            href="https://www.telerik.com/kendo-react-ui/components/filter/"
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
                            Filters enable users to efficiently manage complex data sets by providing an intuitive
                            interface for defining filter expressions.
                        </p>
                    </Column>
                </PageHeader>
                <Frame
                    name="Figma Separator"
                    data-figma-instance="Figma Separator"
                    data-figma-stroke="--kendo-color-border-alt"
                    data-figma-stroke-weight="2"
                    style={{
                        width: '100%',
                        height: 2,
                        background: 'var(--kendo-color-border-alt)',
                    }}
                />
            </Column>

            <Column name="Component examples" gap={96}>
                <ComponentSet name="Filter Group" gap={32} padding={24}>
                    <Row name="Filter group state variants" gap={32}>
                        {filterGroupStates.map((state) => (
                            <Example key={state} label={state}>
                                <FilterGroupVariant state={state} />
                            </Example>
                        ))}
                    </Row>
                </ComponentSet>

                <ComponentSet name="Configuration Item" gap={32} padding={24}>
                    <LayoutGrid name="Configuration item variants" columns={2} gap={32} align="start">
                        {configurationItems.map((item) => (
                            <Example key={item.type} label={item.type}>
                                <ConfigurationItemVariant item={item} />
                            </Example>
                        ))}
                    </LayoutGrid>
                </ComponentSet>

                <Example label="Filter" data-figma-component="Filter">
                    <StandaloneFilterExample />
                </Example>
            </Column>
        </Page>
    );
}
