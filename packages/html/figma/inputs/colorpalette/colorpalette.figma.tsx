import { ColorPalette, ColorPaletteTile } from '../../../src/colorpalette';
import { PALETTEPRESETS } from '../../../src/colorpalette/colorpalette-presets';
import {
    Column,
    ComponentSet,
    Example,
    Frame,
    LayoutGrid,
    Page,
    PageHeader,
} from '../../shared/layout';

const tileStates = [
    { state: 'Normal', hover: false, focus: false, selected: false },
    { state: 'Hover', hover: true, focus: false, selected: false },
    { state: 'Focus', hover: false, focus: true, selected: false },
    { state: 'Selected', hover: false, focus: false, selected: true },
] as const;

type TileState = (typeof tileStates)[number];
type PalettePreset = typeof PALETTEPRESETS[keyof typeof PALETTEPRESETS];

const presetVariants: { type: string; palette: PalettePreset }[] = [
    { type: 'Office', palette: PALETTEPRESETS.office },
    { type: 'Apex', palette: PALETTEPRESETS.apex },
    { type: 'Austin', palette: PALETTEPRESETS.austin },
    { type: 'Clarity', palette: PALETTEPRESETS.clarity },
    { type: 'Slipstream', palette: PALETTEPRESETS.slipstream },
    { type: 'Metro', palette: PALETTEPRESETS.metro },
    { type: 'Flow', palette: PALETTEPRESETS.flow },
    { type: 'Hardcover', palette: PALETTEPRESETS.hardcover },
    { type: 'Trek', palette: PALETTEPRESETS.trek },
    { type: 'Verve', palette: PALETTEPRESETS.verve },
    { type: 'Basic', palette: PALETTEPRESETS.basic },
    { type: 'Monochrome', palette: PALETTEPRESETS.monochrome },
];

const tileColor = 'var(--kendo-color-secondary)';

function TileVariant({ state, hover, focus, selected }: TileState) {
    return (
        <div
            data-figma-component="ColorPalette / Tile"
            data-figma-variant={`State=${state}`}
            style={{ width: 40, height: 40 }}
        >
            <table role="none" style={{ width: 40, height: 40, borderCollapse: 'collapse' }}>
                <tbody>
                    <tr role="row">
                        <ColorPaletteTile
                            color={tileColor}
                            tileSize="40"
                            hover={hover}
                            focus={focus}
                            selected={selected}
                            data-figma-name="_Base ColorPalette Tile"
                            data-figma-instance={state === 'Normal' ? undefined : '_Base ColorPalette Tile'}
                            data-figma-define={state === 'Normal' ? '_Base ColorPalette Tile' : undefined}
                        />
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

function PresetVariant({ type, palette }: { type: string; palette: PalettePreset }) {
    const rowCount = Math.ceil(palette.colors.length / palette.columns);

    return (
        <Frame name="Container" layout="column" gap={0}>
            <ColorPalette
                data-figma-component="ColorPalette / Presets"
                data-figma-variant={`Type=${type}`}
            >
                {Array.from({ length: rowCount }, (_, rowIndex) => (
                    <tr key={rowIndex} role="row" data-figma-name={`Row ${rowIndex + 1}`}>
                        {palette.colors
                            .slice(rowIndex * palette.columns, (rowIndex + 1) * palette.columns)
                            .map((color, colorIndex) => (
                                <ColorPaletteTile
                                    key={colorIndex}
                                    color={color}
                                    data-figma-name="ColorPalette Tile"
                                    data-figma-instance="ColorPalette / Tile"
                                    data-figma-instance-variant="State=Normal"
                                />
                            ))}
                    </tr>
                ))}
            </ColorPalette>
        </Frame>
    );
}

export default function ColorPaletteFigmaPage() {
    return (
        <Page gap={96}>
            <PageHeader gap={48} align="center" style={{ justifyContent: 'space-between' }}>
                <Column gap={16}>
                    <h1>ColorPalette</h1>
                    <p>ColorPalettes provide users with a selection of predefined colors for various design or styling purposes, making color selection easier.</p>
                </Column>
                <Frame
                    name="ColorPalette header illustration placeholder"
                    style={{
                        width: 496.923,
                        height: 266,
                        backgroundColor: 'var(--kendo-color-base)',
                        borderRadius: 24,
                    }}
                    aria-hidden="true"
                />
            </PageHeader>

            <ComponentSet name="ColorPalette / Tile" layout="column" gap={24}>
                {tileStates.map(tileState => (
                    <Example key={tileState.state} label={tileState.state}>
                        <TileVariant {...tileState} />
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet name="ColorPalette / Presets" layout="column" gap={24}>
                <LayoutGrid columns={4} gap={32} align="start">
                    {presetVariants.map(({ type, palette }) => (
                        <Example key={type} label={type}>
                            <PresetVariant type={type} palette={palette} />
                        </Example>
                    ))}
                </LayoutGrid>
            </ComponentSet>
        </Page>
    );
}
