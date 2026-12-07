import { Chip, ChipList } from '../../../src/chip';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const sizes = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
] as const;

const selections = [
    { name: 'Single Select', multiselectable: false, selected: [ false, true, false ] },
    { name: 'Multiple Select', multiselectable: true, selected: [ false, true, true ] },
] as const;

function SchematicChip({ selected }: { selected: boolean }) {
    return (
        <Frame
            name={selected ? 'Schematic / ChipList/Primary/yes' : 'Schematic / ChipList/Secondary/no'}
            layout="row"
            gap={14.615}
            align="center"
            data-figma-fill={selected ? '--kendo-color-primary' : '--kendo-color-primary-subtle-active'}
            {...(!selected && {
                'data-figma-stroke': '--kendo-color-border',
                'data-figma-stroke-weight': '1.462',
            })}
            style={{
                width: selected ? 131.538 : 105.231,
                height: 35.077,
                boxSizing: 'border-box',
                padding: selected ? '0 11.692px 0 17.538px' : '0 17.538px',
                borderRadius: 1000,
                background: selected ? 'var(--kendo-color-primary)' : 'var(--kendo-color-primary-subtle-active)',
                ...(!selected && { border: '1.462px solid var(--kendo-color-border)' }),
            }}
        >
            <Frame
                name="Label"
                data-figma-fill={selected ? '--kendo-color-app-surface' : '--kendo-color-primary'}
                style={{
                    width: 70.154,
                    height: 8.769,
                    borderRadius: 29.231,
                    background: selected ? 'var(--kendo-color-app-surface)' : 'var(--kendo-color-primary)',
                }}
            />
            {selected && (
                <Frame name="Icons" layout="row" gap={0} align="center" style={{ width: 17.538, height: 17.538 }}>
                    <Frame name="Icon Button" align="center" style={{ width: '100%', height: '100%' }}>
                        <svg
                            viewBox="0 0 16 16"
                            data-figma-name="close"
                            data-figma-color="--kendo-color-app-surface"
                            aria-hidden="true"
                            style={{
                                display: 'block',
                                width: '100%',
                                height: '100%',
                                fill: 'none',
                                stroke: 'var(--kendo-color-app-surface)',
                                strokeWidth: 1.5,
                            }}
                        >
                            <path d="M3 3l10 10M13 3 3 13" />
                        </svg>
                    </Frame>
                </Frame>
            )}
        </Frame>
    );
}

function ChipListSchematic() {
    return (
        <Frame
            name="components-chiplist-schematic"
            align="center"
            aria-hidden="true"
            data-figma-fill="--kendo-color-base"
            style={{
                width: 496.923,
                height: 266,
                boxSizing: 'border-box',
                padding: 14.615,
                borderRadius: 24,
                background: 'var(--kendo-color-base)',
                justifyContent: 'center',
            }}
        >
            <Row name="Schematic ChipList" gap={11.692} align="center" style={{ width: 365.385, height: 35.077 }}>
                <SchematicChip selected />
                <SchematicChip selected={false} />
                <SchematicChip selected={false} />
            </Row>
        </Frame>
    );
}

export default function ChipListFigmaPage() {
    return (
        <Page name="ChipList page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader name="Figma Header" gap={64} style={{ paddingBottom: 0, borderBottom: 0 }}>
                    <ChipListSchematic />
                    <Column
                        name="_Base Figma Header"
                        data-figma-instance="_Base Figma Header"
                        gap={24}
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">ChipList</h1>
                        <a
                            data-figma-name="Link"
                            data-figma-instance="Link"
                            href="https://www.telerik.com/kendo-react-ui/components/chips/chiplist"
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
                            ChipLists present collections of chips that allow users to manage and visually represent
                            multiple items or selections.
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

            <LayoutGrid name="ChipList selection sets" columns={2} gap={48} align="start">
                {selections.map(({ name, multiselectable, selected }) => (
                    <ComponentSet key={name} name={`ChipList / ${name}`} layout="column" gap={32} padding={20}>
                        <LayoutGrid name={`${name} size variants`} columns={3} gap={32} align="start">
                            {sizes.map(({ value: size, label: sizeLabel }) => (
                                <Example key={size} label={sizeLabel} gap={16}>
                                    <ChipList
                                        size={size}
                                        multiselectable={multiselectable}
                                        data-figma-component={`ChipList / ${name}`}
                                        data-figma-variant={`Size=${sizeLabel}`}
                                        data-figma-slot-inside="ChipList Slot"
                                    >
                                        {selected.map((isSelected, index) => {
                                            const state = isSelected ? 'Selected' : 'Normal';

                                            return (
                                                <Chip
                                                    key={`${size}-${index}`}
                                                    role="option"
                                                    size={size}
                                                    rounded="medium"
                                                    fillMode="solid"
                                                    themeColor="base"
                                                    selected={isSelected}
                                                    data-figma-name="Chip"
                                                    data-figma-instance="Chip"
                                                    data-figma-instance-variant={`Size=${sizeLabel}, Fill Mode=Solid, Theme Color=Base, State=${state}`}
                                                >
                                                    <span className="k-chip-label" data-figma-name="Label" data-figma-text="Text">
                                                        {name}
                                                    </span>
                                                </Chip>
                                            );
                                        })}
                                    </ChipList>
                                </Example>
                            ))}
                        </LayoutGrid>
                    </ComponentSet>
                ))}
            </LayoutGrid>
        </Page>
    );
}
