import { Icon } from '../../../src/icon';
import { ActionButtons } from '../../../src/action-buttons';
import { Button } from '../../../src/button';
import { Card, CardBody, CardHeader, CardSubtitle, CardTitle } from '../../../src/card';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

type FooterVariant = {
    orientation: 'Float' | 'Horizontal' | 'Vertical';
    position: 'Left' | 'Right' | 'Stretched' | 'Centered';
    alignment: 'start' | 'end' | 'center' | 'stretched';
    direction: 'horizontal' | 'vertical';
};

type CardPart = 'Card Header' | 'Card Body' | 'Card Footer';

const description = 'Cards are flexible UI elements that present information in a structured and visually appealing way.';
const buttonVariant = 'Size=Medium, Fill Mode=Flat, Theme Color=Primary, Content=Icon & Text, State=Normal';

const footerVariants: FooterVariant[] = [
    { orientation: 'Float', position: 'Left', alignment: 'start', direction: 'horizontal' },
    { orientation: 'Float', position: 'Right', alignment: 'end', direction: 'horizontal' },
    { orientation: 'Horizontal', position: 'Stretched', alignment: 'stretched', direction: 'horizontal' },
    { orientation: 'Horizontal', position: 'Centered', alignment: 'center', direction: 'horizontal' },
    { orientation: 'Vertical', position: 'Centered', alignment: 'stretched', direction: 'vertical' },
];

const cardStates = [
    { label: 'Normal', focus: false },
    { label: 'Focus', focus: true },
] as const;

function renderHeader({ isolated, selected, base }: { isolated: boolean; selected: boolean; base: boolean }) {
    return (
        <CardHeader
            style={selected ? { visibility: 'visible' } : isolated ? { position: 'absolute' } : undefined}
            data-figma-name="Card Header"
            data-figma-block-flow=""
            data-figma-slot-inside="Card Header Slot"
            data-figma-bool={isolated ? undefined : 'Show Card Header'}
            data-figma-component={selected ? (base ? '_Base Card Header' : 'Card Header') : undefined}
            data-figma-instance={!base ? '_Base Card Header' : undefined}
        >
            <CardTitle data-figma-name="Title" data-figma-text="Header Text">Header</CardTitle>
            <CardSubtitle data-figma-name="Body" data-figma-text="Subheader Text">Subheader</CardSubtitle>
        </CardHeader>
    );
}

function renderBody({ isolated, selected, base }: { isolated: boolean; selected: boolean; base: boolean }) {
    return (
        <CardBody
            style={selected ? { visibility: 'visible' } : isolated ? { position: 'absolute' } : undefined}
            data-figma-name="Card Body"
            data-figma-block-flow=""
            data-figma-slot-inside="Card Body Slot"
            data-figma-bool={isolated ? undefined : 'Show Card Body'}
            data-figma-component={selected ? (base ? '_Base Card Body' : 'Card Body') : undefined}
            data-figma-instance={!base ? '_Base Card Body' : undefined}
        >
            <p data-figma-name="Body" data-figma-text="Body Text" data-figma-bool="Show Text">
                Some Quick Example Text To Build On The Card Title And Make Up The Bulk Of The Card Content.
            </p>
        </CardBody>
    );
}

function renderButtons() {
    return (
        <>
            <Button
                size="medium"
                fillMode="flat"
                themeColor="primary"
                text="Button"
                data-figma-name="Button"
                data-figma-instance="Button"
                data-figma-instance-variant={buttonVariant}
            />
            <Button
                size="medium"
                fillMode="flat"
                themeColor="primary"
                text="Button"
                data-figma-name="Button"
                data-figma-instance="Button"
                data-figma-instance-variant={buttonVariant}
            />
        </>
    );
}

function renderFooter({
    selected,
    isolated,
    base,
    instance,
    variant,
}: {
    selected: boolean;
    isolated: boolean;
    base: boolean;
    instance: boolean;
    variant: FooterVariant;
}) {
    const orientationSlot = variant.direction === 'horizontal'
        ? 'Card Footer Horizontal Slot'
        : 'Card Footer Vertical Slot';
    const baseName = variant.direction === 'horizontal' ? '_Base Card Footer' : '_Base Card Footer Vertical';
    const variantName = `Orientation=${variant.orientation},Position=${variant.position}`;

    return (
        <ActionButtons
            className="k-card-actions"
            alignment={variant.alignment}
            orientation={variant.direction}
            style={selected ? { visibility: 'visible' } : isolated ? { position: 'absolute' } : undefined}
            data-figma-name="Card Footer"
            data-figma-component={selected ? (base ? baseName : 'Card Footer') : undefined}
            data-figma-variant={selected && !base ? variantName : undefined}
            data-figma-instance={instance ? 'Card Footer' : selected && !base ? baseName : undefined}
            data-figma-instance-variant={instance ? 'Orientation=Float,Position=Left' : undefined}
            data-figma-bool={instance ? 'Show Card Footer' : undefined}
            data-figma-slot-inside={orientationSlot}
        >
            {renderButtons()}
        </ActionButtons>
    );
}

function CardComposition({
    part,
    base = false,
    variant = footerVariants[0],
    state,
}: {
    part?: CardPart;
    base?: boolean;
    variant?: FooterVariant;
    state?: typeof cardStates[number]['label'];
}) {
    const projection = part !== undefined;
    const cardState = state ?? 'Normal';

    return (
        <Card
            orientation="vertical"
            focus={state === 'Focus'}
            style={{
                width: projection ? 262 : 300,
                visibility: projection ? 'hidden' : undefined,
            }}
            data-figma-name="Card"
            data-figma-slot-inside="Card Slot"
            data-figma-component={projection ? undefined : 'Card'}
            data-figma-variant={projection ? undefined : `State=${cardState}`}
        >
            {renderHeader({ isolated: projection, selected: part === 'Card Header', base })}
            {renderBody({ isolated: projection, selected: part === 'Card Body', base })}
            {renderFooter({
                selected: part === 'Card Footer',
                isolated: projection,
                base,
                instance: !projection,
                variant,
            })}
        </Card>
    );
}

function CardPartExample({ part, label, variant }: { part: CardPart; label: string; variant?: FooterVariant }) {
    return (
        <Example label={label}>
            <CardComposition part={part} variant={variant} />
        </Example>
    );
}

function BasePartExample({ part, label, variant }: { part: CardPart; label: string; variant?: FooterVariant }) {
    return (
        <Example label={label}>
            <CardComposition part={part} base variant={variant} />
        </Example>
    );
}

function FooterExample({ variant }: { variant: FooterVariant }) {
    const label = variant.orientation === 'Vertical'
        ? 'Vertical / Centered (Stretched)'
        : `${variant.orientation} / ${variant.position}`;

    return <CardPartExample part="Card Footer" label={label} variant={variant} />;
}

function FullCardExample({ state }: { state: typeof cardStates[number] }) {
    return (
        <Example label={state.label}>
            <CardComposition state={state.label} />
        </Example>
    );
}

export default function CardFigmaPage() {
    return (
        <Page name="Card page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    data-figma-sizing="hug,hug"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Frame
                        name="components-card-schematic"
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
                        <h1 data-figma-name="Title">Card</h1>
                        <Row
                            name="Documentation"
                            data-figma-color="--kendo-color-secondary"
                            data-figma-sizing="hug,hug"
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

            <Row name="Public part sets" gap={64} align="start">
                <ComponentSet name="Card Header" layout="row" gap={24} padding={24}>
                    <CardPartExample part="Card Header" label="Card Header" />
                </ComponentSet>
                <ComponentSet name="Card Body" layout="row" gap={24} padding={24}>
                    <CardPartExample part="Card Body" label="Card Body" />
                </ComponentSet>
            </Row>

            <Row name="Public composition sets" gap={64} align="start">
                <ComponentSet name="Card Footer" layout="grid" columns={2} gap={32} padding={24}>
                    {footerVariants.map((variant) => (
                        <FooterExample
                            key={`${variant.orientation}-${variant.position}`}
                            variant={variant}
                        />
                    ))}
                </ComponentSet>
                <ComponentSet name="Card" layout="grid" columns={2} gap={32} padding={24}>
                    {cardStates.map((state) => (
                        <FullCardExample key={state.label} state={state} />
                    ))}
                </ComponentSet>
            </Row>

            <Frame name="Base component gallery" layout="row" gap={64}>
                <BasePartExample part="Card Header" label="_Base Card Header" />
                <BasePartExample part="Card Body" label="_Base Card Body" />
                <BasePartExample part="Card Footer" label="_Base Card Footer" />
                <BasePartExample part="Card Footer" label="_Base Card Footer Vertical" variant={footerVariants[4]} />
            </Frame>
        </Page>
    );
}
