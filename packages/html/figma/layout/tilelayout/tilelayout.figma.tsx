import { CardMedia } from '../../../src/card/card-media';
import { Icon } from '../../../src/icon';
import { TileLayout, TileLayoutItem } from '../../../src/tilelayout';
import { Column, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

const imageSource = new URL('./tilelayout-card.jpg', import.meta.url).href;
const bodyCopy = 'Some Quick Example Text To Build On The Card Title And Make Up The Bulk Of The Card Content.';
const description = 'TileLayouts are UI elements for organizing information into dashboard-like views.';

const gridItems = [
    { name: 'top-wide', column: 1, row: 1, columnSpan: 3, rowSpan: 1 },
    { name: 'top-right', column: 4, row: 1, columnSpan: 1, rowSpan: 1 },
    { name: 'second-left', column: 1, row: 2, columnSpan: 2, rowSpan: 1 },
    { name: 'second-middle', column: 3, row: 2, columnSpan: 1, rowSpan: 1 },
    { name: 'right-tall', column: 4, row: 2, columnSpan: 1, rowSpan: 2 },
    { name: 'left-tall', column: 1, row: 3, columnSpan: 2, rowSpan: 2 },
    { name: 'third-middle', column: 3, row: 3, columnSpan: 1, rowSpan: 1 },
    { name: 'bottom-wide', column: 3, row: 4, columnSpan: 2, rowSpan: 1 },
] as const;

function CardHeaderContent() {
    return (
        <>
            <span data-figma-name="Title" data-figma-text="Header">Header</span>
            <span
                data-figma-name="Body"
                data-figma-text="Subheader"
                data-figma-hidden=""
                aria-hidden="true"
            >
                Subheader
            </span>
        </>
    );
}

function CardBodyContent() {
    return (
        <div
            data-figma-name="Card Body Slot"
            style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0 }}
        >
            <div
                data-figma-name="Text"
                data-figma-text={bodyCopy}
                style={{ position: 'absolute', left: 0, top: 0, width: 266, height: 72 }}
            >
                {bodyCopy}
            </div>
            <CardMedia
                src={imageSource}
                aria-hidden="true"
                data-figma-name="Image"
                style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'block',
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: '50% 50%',
                }}
            />
        </div>
    );
}

function TileCard() {
    return (
        <Frame
            name="TileLayout Card"
            data-figma-component="TileLayout Card"
            style={{ width: 300, height: 400 }}
        >
            <TileLayout
                columns={1}
                columnWidth="300px"
                rowHeight="400px"
                gap="0px"
                style={{ width: '100%', height: '100%', padding: 0 }}
            >
                <TileLayoutItem
                    header={<CardHeaderContent />}
                    body={<CardBodyContent />}
                    style={{ width: '100%', height: '100%' }}
                />
            </TileLayout>
        </Frame>
    );
}

function TileGrid() {
    return (
        <Frame
            name="TileLayout Grid"
            data-figma-component="TileLayout Grid"
            style={{ width: 1356, height: 1596 }}
        >
            <TileLayout
                columns={4}
                columnWidth="1fr"
                rowHeight="379px"
                gap="16px"
                style={{ width: '100%', height: '100%' }}
            >
                {gridItems.map(({ name, column, row, columnSpan, rowSpan }) => (
                    <TileLayoutItem
                        key={name}
                        header={<CardHeaderContent />}
                        body={<CardBodyContent />}
                        style={{
                            gridColumnStart: column,
                            gridColumnEnd: `span ${columnSpan}`,
                            gridRowStart: row,
                            gridRowEnd: `span ${rowSpan}`,
                            width: '100%',
                            height: '100%',
                        }}
                    />
                ))}
            </TileLayout>
        </Frame>
    );
}

export default function TileLayoutFigmaPage() {
    return (
        <Page name="TileLayout page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    data-figma-sizing="hug,hug"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Frame
                        name="components-tilelayout-schematic"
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
                        name="Header Text"
                        data-figma-color="--kendo-color-on-app-surface"
                        data-figma-sizing="fixed,hug"
                        gap={24}
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">TileLayout</h1>
                        <Row
                            name="Documentation"
                            data-figma-color="--kendo-color-secondary"
                            gap={8}
                            align="center"
                        >
                            <Icon icon="hyperlink-open" size="small" data-figma-name="Icon" aria-hidden="true" />
                            <span data-figma-name="Label">Documentation</span>
                        </Row>
                        <p data-figma-name="Description">{description}</p>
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

            <Row name="Standalone examples" gap={64} align="start">
                <Example label="Tile Layout Item">
                    <TileCard />
                </Example>
                <Example label="Tile Layout Grid">
                    <TileGrid />
                </Example>
            </Row>
        </Page>
    );
}
