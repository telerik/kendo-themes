import { Icon } from '../../../src/icon';
import { Label } from '../../../src/label';
import { ChunkProgressBar } from '../../../src/progressbar';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

type Variant = {
    direction: 'Default' | 'Reversed';
    orientation: 'Horizontal' | 'Vertical';
    state: 'Inactive' | 'Active' | 'Disabled';
};

const variants: Variant[] = [
    { direction: 'Default', orientation: 'Horizontal', state: 'Inactive' },
    { direction: 'Default', orientation: 'Horizontal', state: 'Active' },
    { direction: 'Default', orientation: 'Horizontal', state: 'Disabled' },
    { direction: 'Default', orientation: 'Vertical', state: 'Inactive' },
    { direction: 'Default', orientation: 'Vertical', state: 'Active' },
    { direction: 'Default', orientation: 'Vertical', state: 'Disabled' },
    { direction: 'Reversed', orientation: 'Horizontal', state: 'Inactive' },
    { direction: 'Reversed', orientation: 'Horizontal', state: 'Active' },
    { direction: 'Reversed', orientation: 'Horizontal', state: 'Disabled' },
];

const groups = [
    { caption: 'Horizontal ChunkProgressBar - Default', direction: 'Default', orientation: 'Horizontal' },
    { caption: 'ChunkProgressBar Without Buttons - Horizontal', direction: 'Default', orientation: 'Vertical' },
    { caption: 'Horizontal ChunkProgressBar - Reversed', direction: 'Reversed', orientation: 'Horizontal' },
] as const;

const description = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget. ';

function variantName({ direction, orientation, state }: Variant) {
    return `Direction=${direction}, Orientation=${orientation}, State=${state}`;
}

function ChunkVariant({ variant }: { variant: Variant }) {
    const horizontal = variant.orientation === 'Horizontal';
    const progress = variant.state === 'Inactive' ? 0 : 1;
    const style = horizontal
        ? { width: 426, height: 22 }
        : { width: 22, height: { Inactive: 328, Active: 330, Disabled: 326 }[variant.state] };

    return (
        horizontal
            ? (
                <Row name={variantName(variant)} gap={16} align="center">
                    <Frame
                        name={variant.state}
                        style={{
                            width: 58,
                            color: 'var(--kendo-color-subtle)',
                            font: '400 12px/1.5 Inter, sans-serif',
                        }}
                    >
                        {variant.state}
                    </Frame>
                    <ChunkProgressBar
                        data-figma-name="ChunkProgressBar"
                        data-figma-component="ChunkProgressBar"
                        data-figma-variant={variantName(variant)}
                        chunkCount={5}
                        progress={progress}
                        orientation="horizontal"
                        reverse={variant.direction === 'Reversed'}
                        disabled={variant.state === 'Disabled'}
                        style={style}
                    />
                </Row>
            )
            : (
                <Column name={variantName(variant)} gap={8} align="center">
                    <Frame
                        name={variant.state}
                        style={{
                            color: 'var(--kendo-color-subtle)',
                            font: '400 12px/1.5 Inter, sans-serif',
                        }}
                    >
                        {variant.state}
                    </Frame>
                    <ChunkProgressBar
                        data-figma-name="ChunkProgressBar"
                        data-figma-component="ChunkProgressBar"
                        data-figma-variant={variantName(variant)}
                        chunkCount={5}
                        progress={progress}
                        orientation="vertical"
                        reverse={false}
                        disabled={variant.state === 'Disabled'}
                        style={style}
                    />
                </Column>
            )
    );
}

function RangeLabel({ text, width }: { text: string; width: number }) {
    return (
        <Label
            data-figma-name="Label"
            style={{ width, height: 24, margin: 0, padding: 0 }}
        >
            <span data-figma-name="Label">{text}</span>
            <span data-figma-name="(Optional)" data-figma-hidden="" aria-hidden="true" hidden>
                (Optional)
            </span>
        </Label>
    );
}

export default function ChunkProgressBarFigmaPage() {
    return (
        <Page name="ChunkProgressBar page" gap={96}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                gap={64}
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column
                    name="Header text"
                    gap={24}
                    data-figma-color="--kendo-color-on-app-surface"
                    data-figma-sizing="fixed,hug"
                    style={{
                        width: 1050,
                        color: 'var(--kendo-color-on-app-surface)',
                        fontFamily: 'Roboto, Inter, system-ui, sans-serif',
                    }}
                >
                    <h1 data-figma-name="Title">ChunkProgressBar</h1>
                    <Row
                        name="Link"
                        data-figma-instance="Link"
                        data-figma-hidden=""
                        data-figma-sizing="hug,hug"
                        gap={8}
                        align="center"
                        style={{
                            height: 28,
                            color: 'var(--kendo-color-secondary)',
                            fontSize: 20,
                            lineHeight: 1.42,
                            textTransform: 'uppercase',
                            textDecoration: 'underline',
                        }}
                    >
                        <Icon
                            icon="hyperlink-open"
                            size="small"
                            variant="outline"
                            data-figma-name="hyperlink-open"
                            data-figma-instance="hyperlink-open"
                            data-figma-instance-variant="Style=Outline"
                            aria-hidden="true"
                        />
                        <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                            DOCUMENTATION
                        </span>
                    </Row>
                    <p data-figma-name={description} data-figma-hidden="" aria-hidden="true">
                        {description}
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
                    opacity: 0.5,
                    background: 'var(--kendo-color-border-alt)',
                }}
            />

            <ComponentSet name="ChunkProgressBar" layout="column" gap={32}>
                {groups.map(group => {
                    const groupVariants = variants.filter(variant =>
                        variant.direction === group.direction && variant.orientation === group.orientation
                    );

                    return (
                        <Example key={group.caption} label={group.caption} gap={24}>
                            {group.orientation === 'Horizontal'
                                ? (
                                    <Column name={`${group.caption} variants`} gap={24}>
                                        {groupVariants.map(variant => (
                                            <ChunkVariant key={variantName(variant)} variant={variant} />
                                        ))}
                                    </Column>
                                )
                                : (
                                    <LayoutGrid name={`${group.caption} variants`} columns={3} gap={48} align="start">
                                        {groupVariants.map(variant => (
                                            <ChunkVariant key={variantName(variant)} variant={variant} />
                                        ))}
                                    </LayoutGrid>
                                )}
                        </Example>
                    );
                })}
            </ComponentSet>

            <ComponentSet name="ChunkProgressBar Examples" layout="column" gap={32}>
                <Example label="Value And Ranges" gap={16}>
                    <Frame
                        name="Type=Value and Ranges"
                        data-figma-component="ChunkProgressBar Examples"
                        data-figma-variant="Type=Value and Ranges"
                        layout="row"
                        gap={8}
                        align="center"
                    >
                        <RangeLabel text="Min: -10" width={55} />
                        <ChunkProgressBar
                            data-figma-name="ChunkProgressBar"
                            chunkCount={10}
                            progress={6}
                            orientation="horizontal"
                            style={{ width: 255, height: 20 }}
                        />
                        <RangeLabel text="Max: 10" width={52} />
                    </Frame>
                </Example>

                <Example label="Indeterminate" gap={16}>
                    <Frame
                        name="Type=Indeterminate"
                        data-figma-component="ChunkProgressBar Examples"
                        data-figma-variant="Type=Indeterminate"
                        layout="row"
                    >
                        <ChunkProgressBar
                            data-figma-name="Horizontal Progressbar"
                            chunkCount={10}
                            progress={0}
                            orientation="horizontal"
                            indeterminate
                            style={{ width: 324, height: 22 }}
                        />
                    </Frame>
                </Example>
            </ComponentSet>
        </Page>
    );
}
