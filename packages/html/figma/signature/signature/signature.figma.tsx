import { Icon } from '../../../src/icon';
import { Signature } from '../../../src/signature';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const sizes = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
] as const;

const fillModes = [
    { value: 'solid', label: 'Solid' },
    { value: 'outline', label: 'Outline' },
    { value: 'flat', label: 'Flat' },
] as const;

const states = [
    { label: 'Normal', props: {} },
    { label: 'Hover', props: { hover: true } },
    { label: 'Focus', props: { focus: true } },
    { label: 'Invalid', props: { invalid: true } },
    { label: 'Invalid Focus', props: { invalid: true, focus: true } },
    { label: 'Disabled', props: { disabled: true } },
    { label: 'Read-only', props: {} },
] as const;

const headerDescription = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.';

export default function SignatureFigmaPage() {
    return (
        <Page name="Signature page" gap={96}>
            <PageHeader
                name="Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="Signature schematic"
                            aria-hidden="true"
                            style={{
                                width: 497,
                                height: 266,
                                boxSizing: 'border-box',
                                padding: 14.615,
                                borderRadius: 24,
                                background: 'var(--kendo-color-base)',
                            }}
                        />
                        <Column
                            name="Header text"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1>Signature</h1>
                            <Row name="Link" data-figma-hidden="" aria-hidden="true">
                                <Icon icon="hyperlink-open" data-figma-name="Icon" />
                                <span data-figma-name="Label" data-figma-text="Documentation">
                                    Documentation
                                </span>
                            </Row>
                            <p data-figma-name={headerDescription} data-figma-hidden="" aria-hidden="true">
                                {headerDescription}
                            </p>
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                        }}
                    />
                </Column>
            </PageHeader>

            <ComponentSet name="Signature" layout="column" gap={48} padding={32}>
                <LayoutGrid name="Signature sizes" columns={3} gap={32}>
                    {sizes.map(({ value: size, label: sizeLabel }) => (
                        <Example key={size} label={sizeLabel} gap={24}>
                            <LayoutGrid name={`${sizeLabel} fill modes`} columns={3} gap={24}>
                                {fillModes.map(({ value: fillMode, label: fillLabel }) => (
                                    <Example key={fillMode} label={fillLabel} gap={16}>
                                        <Column name={`${fillLabel} states`} gap={16}>
                                            {states.map(({ label: stateLabel, props }) => {
                                                const variant = `Size=${sizeLabel}, Fill Mode=${fillLabel}, State=${stateLabel}`;
                                                return (
                                                    <Example key={stateLabel} label={stateLabel} gap={8}>
                                                        <Signature
                                                            size={size}
                                                            fillMode={fillMode}
                                                            {...props}
                                                            data-figma-component="Signature"
                                                            data-figma-variant={variant}
                                                        />
                                                    </Example>
                                                );
                                            })}
                                        </Column>
                                    </Example>
                                ))}
                            </LayoutGrid>
                        </Example>
                    ))}
                </LayoutGrid>
            </ComponentSet>

            <ComponentSet name="_Base DrawArea Content" layout="row" gap={64}>
                {sizes.map(({ value: size, label }) => (
                    <Example key={size} label={label}>
                        <Signature
                            size={size}
                            fillMode="solid"
                            data-figma-component="_Base DrawArea Content"
                            data-figma-variant={`Size=${label}`}
                        />
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
