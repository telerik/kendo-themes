import { Bubble } from '../../../src/bubble';
import { Button } from '../../../src/button';
import { ButtonGroup } from '../../../src/button-group';
import { Icon } from '../../../src/icon';
import { Map } from '../../../src/map';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader } from '../../shared/layout';

const states = [
    { label: 'Normal' },
    { label: 'Hover' },
] as const;

const navigatorDirections = [
    { direction: 'west', icon: 'chevron-left', className: 'k-navigator-w' },
    { direction: 'east', icon: 'chevron-right', className: 'k-navigator-e' },
    { direction: 'north', icon: 'chevron-up', className: 'k-navigator-n' },
    { direction: 'south', icon: 'chevron-down', className: 'k-navigator-s' },
] as const;

const bubbleLocations = [
    { x: 792, y: 48, size: 35, state: 'Normal' },
    { x: 773, y: 115, size: 54, state: 'Normal' },
    { x: 511, y: 66, size: 27, state: 'Normal' },
    { x: 503, y: 124, size: 35, state: 'Hover' },
    { x: 579, y: 115, size: 44, state: 'Normal' },
] as const;

type State = typeof states[number]['label'];
type Preview = 'Default' | 'Bubble';

function renderNavigatorButton(state: State) {
    return (
        <Button
            data-figma-component="Navigator Button"
            data-figma-variant={`State=${state}`}
            data-figma-name="Navigator Button"
            className="k-navigator-e"
            fillMode="flat"
            rounded="full"
            size={null}
            icon={<Icon className="k-button-icon" icon="chevron-right" data-figma-name="Icon" />}
            aria-label="Pan east"
            hover={state === 'Hover'}
            style={{ width: 16, height: 16, padding: 0, lineHeight: 1, boxShadow: 'none' }}
        />
    );
}

function renderNavigator(state: State) {
    return (
        <div
            className="k-map"
            data-figma-component="Navigator"
            data-figma-variant={`State=${state}`}
            style={{ display: 'flow-root', position: 'relative', width: 82, height: 82, background: 'transparent' }}
        >
            <div className="k-navigator" data-figma-name="Navigator">
                {navigatorDirections.map(({ direction, icon, className }) => {
                    const hovered = state === 'Hover' && direction === 'north';

                    return (
                        <Button
                            key={direction}
                            className={className}
                            fillMode="flat"
                            rounded="full"
                            size={null}
                            icon={<Icon className="k-button-icon" icon={icon} data-figma-name="Icon" />}
                            aria-label={`Pan ${direction}`}
                            hover={hovered}
                            data-figma-instance="Navigator Button"
                            data-figma-instance-variant={`State=${hovered ? 'Hover' : 'Normal'}`}
                            data-figma-name="Navigator Button"
                        />
                    );
                })}
            </div>
        </div>
    );
}

function renderZoomControl(state: State) {
    return (
        <div
            className="k-map"
            data-figma-component="Zoom Control"
            data-figma-variant={`State=${state}`}
            style={{ display: 'flow-root', position: 'relative', width: 112, height: 70, background: 'transparent' }}
        >
            <ButtonGroup className="k-group-horizontal k-zoom-control" data-figma-name="ButtonGroup">
                <Button
                    className="k-zoom-in"
                    icon={<Icon className="k-button-icon" icon="plus" data-figma-name="Icon" />}
                    aria-label="Zoom in"
                    hover={state === 'Hover'}
                    data-figma-name="ButtonGroup Buttons"
                    data-figma-instance="ButtonGroup Buttons"
                    data-figma-instance-variant={`Size=Medium, Fill Mode=Solid, Position=First, Content=Icon, State=${state}`}
                />
                <Button
                    className="k-zoom-out"
                    icon={<Icon className="k-button-icon" icon="minus" data-figma-name="Icon" />}
                    aria-label="Zoom out"
                    data-figma-name="ButtonGroup Buttons"
                    data-figma-instance="ButtonGroup Buttons"
                    data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Position=Last, Content=Icon, State=Normal"
                />
            </ButtonGroup>
        </div>
    );
}

const mapAttribution = (
    <>
        &copy; <a href="#">OpenStreetMap contributors</a>
    </>
);

function renderMap(preview: Preview) {
    return (
        <Map
            data-figma-component="Map"
            data-figma-variant={`Preview=${preview}`}
            style={{ position: 'relative', width: 979, height: 468 }}
            markerStyle={{
                zIndex: '1000',
                left: '552px',
                top: '84px',
                width: '16px',
                height: '16px',
                ...(preview === 'Bubble' ? { visibility: 'hidden' } : {}),
            }}
            attribution={mapAttribution}
        >
            {preview === 'Bubble' && bubbleLocations.map(({ x, y, size, state }) => (
                <Bubble
                    key={`${x}-${y}`}
                    style={{ position: 'absolute', left: x, top: y, width: size, height: size }}
                    data-figma-name="Bubble Layer"
                    data-figma-instance="Bubble Layer"
                    data-figma-instance-variant={`State=${state}`}
                    hover={state === 'Hover'}
                />
            ))}
        </Map>
    );
}

export default function MapFigmaPage() {
    return (
        <Page name="Map page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader name="Figma Header" gap={64} style={{ paddingBottom: 0, borderBottom: 0 }}>
                    <Frame
                        name="Map Illustration Placeholder"
                        aria-hidden="true"
                        data-figma-fill="--kendo-color-base"
                        style={{
                            width: 496.923,
                            height: 266,
                            boxSizing: 'border-box',
                            padding: 14.615,
                            borderRadius: 24,
                            background: 'var(--kendo-color-base)',
                        }}
                    />
                    <Column
                        name="Header Text"
                        gap={24}
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">Map</h1>
                        <a
                            data-figma-name="Documentation"
                            data-figma-color="--kendo-color-secondary"
                            href="https://www.telerik.com/kendo-react-ui/components/map/"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                width: 'fit-content',
                                textDecoration: 'underline',
                            }}
                        >
                            <Icon icon="hyperlink-open" size="small" data-figma-name="Icon" />
                            <span data-figma-name="Label" data-figma-text="Documentation">Documentation</span>
                        </a>
                        <p data-figma-name="Description">
                            The Map UI component provides a visual representation of geospatial information.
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

            <LayoutGrid name="Map component examples" columns={3} gap={48} align="start">
                <ComponentSet name="Navigator Button" layout="row" gap={40}>
                    {states.map(({ label }) => (
                        <Example key={label} label={label}>
                            {renderNavigatorButton(label)}
                        </Example>
                    ))}
                </ComponentSet>

                <ComponentSet name="Navigator" layout="row" gap={40}>
                    {states.map(({ label }) => (
                        <Example key={label} label={label}>
                            {renderNavigator(label)}
                        </Example>
                    ))}
                </ComponentSet>

                <ComponentSet name="Zoom Control" layout="row" gap={40}>
                    {states.map(({ label }) => (
                        <Example key={label} label={label}>
                            {renderZoomControl(label)}
                        </Example>
                    ))}
                </ComponentSet>

                <Example label="Location Pin">
                    <Icon
                        data-figma-name="Location Pin"
                        icon="map-marker-target"
                        size="medium"
                        style={{ width: 16, height: 16 }}
                    />
                </Example>

                <ComponentSet name="Bubble Layer" layout="row" gap={40}>
                    {states.map(({ label }) => (
                        <Example key={label} label={label}>
                            <Bubble
                                data-figma-component="Bubble Layer"
                                data-figma-variant={`State=${label}`}
                                style={{ width: 35, height: 35 }}
                                hover={label === 'Hover'}
                            />
                        </Example>
                    ))}
                </ComponentSet>
            </LayoutGrid>

            <ComponentSet name="Map" layout="column" gap={48}>
                <Example label="Default Preview" gap={16}>
                    {renderMap('Default')}
                </Example>
                <Example label="Bubble Preview" gap={16}>
                    {renderMap('Bubble')}
                </Example>
            </ComponentSet>
        </Page>
    );
}
