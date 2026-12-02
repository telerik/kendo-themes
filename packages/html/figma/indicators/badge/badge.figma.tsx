import { Badge } from '../../../src/badge';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const sizes = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
] as const;

const fillModes = [
    { value: 'solid', label: 'Solid' },
    { value: 'outline', label: 'Outline' },
    { value: 'tint', label: 'Tint' },
] as const;

const themeColors = [
    { value: 'primary', label: 'Primary' },
    { value: 'base', label: 'Base' },
    { value: 'info', label: 'Info' },
    { value: 'success', label: 'Success' },
    { value: 'warning', label: 'Warning' },
    { value: 'error', label: 'Error' },
    { value: 'secondary', label: 'Secondary' },
    { value: 'tertiary', label: 'Tertiary' },
] as const;

const shapes = [
    { label: 'Rectangle', rounded: 'none', text: 'Rectangle', hasIcons: true },
    { label: 'Rounded Rectangle', rounded: 'medium', text: 'Rounded', hasIcons: true },
    { label: 'Circle', rounded: 'full', text: '1', hasIcons: false },
    { label: 'Pill', rounded: 'full', text: 'Pill Badge', hasIcons: true },
    { label: 'Dot', rounded: 'full', text: null, hasIcons: false },
] as const;

type BadgeShape = (typeof shapes)[number];
type BadgeFillMode = (typeof fillModes)[number];

const variantColumns = shapes.flatMap(shape =>
    fillModes
        .filter(fillMode => fillMode.value !== 'tint' || shape.label === 'Rectangle')
        .map(fillMode => ({ shape, fillMode }))
);

function BadgeStar({ after = false }: { after?: boolean }) {
    return (
        <Icon
            icon="star"
            className="k-badge-icon"
            data-figma-name={after ? 'Icon After' : 'Icon'}
            data-figma-bool={after ? 'Show Icon After' : 'Show icon'}
            data-figma-instance="star"
            data-figma-instance-variant="Style=Outline"
            data-figma-instance-part="svg"
            data-figma-swap="Instance"
        />
    );
}

function BadgeText({ shape, text }: { shape: BadgeShape; text: string }) {
    const identity = shape.label === 'Rectangle'
        ? { name: 'Rectangle', text: 'Text (Rectangle)' }
        : shape.label === 'Rounded Rectangle'
            ? { name: 'Rounded', text: 'Text (Rounded)' }
            : shape.label === 'Circle'
                ? { name: '1', text: 'Text (Circle)' }
                : shape.label === 'Pill'
                    ? { name: 'Pill Badge', text: 'Text (Pill)' }
                    : null;

    if (!identity) {
        return null;
    }

    return (
        <span className="k-badge-text" data-figma-name={identity.name} data-figma-text={identity.text}>
            {text}
        </span>
    );
}

function HiddenCircleIcon() {
    return (
        <div
            data-figma-name="Badge Icon"
            data-figma-hidden=""
            data-figma-preserve-hidden=""
            aria-hidden="true"
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 12,
                height: 12,
                overflow: 'hidden',
            }}
        >
            <Icon
                icon="check"
                className="k-badge-icon"
                data-figma-instance="check"
                data-figma-instance-variant="Style=Outline"
                data-figma-instance-part="svg"
                data-figma-swap="Instance"
                style={{ width: 12, height: 12 }}
            />
        </div>
    );
}

function BadgeSchematic() {
    return (
        <Frame
            name="components-badge-schematic"
            aria-hidden="true"
            style={{ width: 496.923, height: 266 }}
        />
    );
}

function HeaderDocumentation() {
    return (
        <a
            href="https://www.telerik.com/kendo-react-ui/components/indicators/badge/"
            data-figma-name="Documentation"
            data-figma-color="--kendo-color-secondary"
            data-figma-sizing="hug,hug"
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                height: 28,
                fontSize: 20,
                lineHeight: 1.42,
                textTransform: 'uppercase',
                textDecoration: 'underline',
                color: 'var(--kendo-color-secondary)',
            }}
        >
            <Icon icon="hyperlink-open" data-figma-name="Icon" aria-hidden="true" style={{ width: 24, height: 24 }} />
            <span data-figma-name="Label">Documentation</span>
        </a>
    );
}

function BaseComponentsTitle() {
    return (
        <Row
            name="Base Components Title"
            gap={16}
            align="center"
            data-figma-color="--kendo-color-subtle"
            data-figma-sizing="hug,hug"
            style={{
                font: '400 30px/1.4 Roboto, Inter, sans-serif',
                textTransform: 'uppercase',
                color: 'var(--kendo-color-subtle)',
            }}
        >
            <svg
                data-figma-name="Icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
                style={{ width: 22, height: 22, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }}
            >
                <path d="M12 3l4 4-4 4-4-4zM12 13l4 4-4 4-4-4zM3 12l4-4 4 4-4 4zM13 12l4-4 4 4-4 4z" />
            </svg>
            <span data-figma-name="Title">Base Components</span>
        </Row>
    );
}

function MatrixLabel({ name, children }: { name: string; children: string }) {
    return (
        <Frame
            name={name}
            style={{
                font: '400 12px/1.5 Inter, sans-serif',
                color: 'var(--kendo-color-subtle)',
                textTransform: 'uppercase',
            }}
        >
            {children}
        </Frame>
    );
}

function PublicBadgeMatrix({ size, sizeLabel }: { size: (typeof sizes)[number]['value']; sizeLabel: string }) {
    return (
        <Example label={sizeLabel} layout="grid" columns="subgrid" gap={16}>
            <LayoutGrid
                name={`${sizeLabel} Badge variants`}
                columns="subgrid"
                gap={16}
                align="center"
                style={{ justifyItems: 'start' }}
            >
                <MatrixLabel name="Theme Color">Theme Color</MatrixLabel>
                {variantColumns.map(({ shape, fillMode }) => (
                    <MatrixLabel key={`${shape.label}-${fillMode.value}`} name={`${shape.label} / ${fillMode.label}`}>
                        {`${shape.label} / ${fillMode.label}`}
                    </MatrixLabel>
                ))}
                {themeColors.flatMap(themeColor => [
                    <MatrixLabel key={`${themeColor.value}-label`} name={themeColor.label}>
                        {themeColor.label}
                    </MatrixLabel>,
                    ...variantColumns.map(({ shape, fillMode }) => {
                        const text = shape.label === 'Rounded Rectangle'
                            && fillMode.value === 'solid'
                            && (themeColor.label === 'Success' || themeColor.label === 'Tertiary')
                            ? 'Rectangle'
                            : shape.text;
                        const variant = `Size=${sizeLabel}, Fill Mode=${fillMode.label}, Shape=${shape.label}, Theme Color=${themeColor.label}`;

                        return (
                            <Badge
                                key={`${sizeLabel}-${shape.label}-${fillMode.value}-${themeColor.value}`}
                                data-figma-component="Badge"
                                data-figma-variant={variant}
                                size={size}
                                rounded={shape.rounded}
                                fillMode={fillMode.value}
                                themeColor={themeColor.value}
                                icon={shape.hasIcons ? <BadgeStar /> : undefined}
                                endIcon={shape.hasIcons ? <BadgeStar after /> : undefined}
                            >
                                {text !== null && <BadgeText shape={shape} text={text} />}
                            </Badge>
                        );
                    }),
                ])}
            </LayoutGrid>
        </Example>
    );
}

function BaseBadgeExamples() {
    return (
        <Column name="Base Components" gap={24}>
            <BaseComponentsTitle />
            {sizes.map(({ value: size, label: sizeLabel }) => (
                <Column
                    key={size}
                    name={sizeLabel === 'Medium' ? 'Structural Components' : sizeLabel}
                    gap={16}
                >
                    <Frame name={sizeLabel}>{sizeLabel}</Frame>
                    <LayoutGrid name={`${sizeLabel} base examples`} columns={shapes.length} gap={32} align="start">
                        {shapes.map(shape => {
                            const fillMode: BadgeFillMode['value'] = shape.label === 'Circle' || shape.label === 'Dot'
                                ? 'solid'
                                : 'outline';
                            const variant = `Size=${sizeLabel}, Shape=${shape.label}`;

                            return (
                                <Example key={`${size}-${shape.label}`} label={shape.label}>
                                    <Badge
                                        data-figma-name="_Base Badge"
                                        data-figma-component="_Base Badge"
                                        data-figma-variant={variant}
                                        size={size}
                                        rounded={shape.rounded}
                                        fillMode={fillMode}
                                        themeColor="base"
                                        icon={shape.hasIcons ? <BadgeStar /> : undefined}
                                        endIcon={shape.hasIcons ? <BadgeStar after /> : undefined}
                                    >
                                        {shape.text !== null && <BadgeText shape={shape} text={shape.text} />}
                                        {shape.label === 'Circle' && <HiddenCircleIcon />}
                                    </Badge>
                                </Example>
                            );
                        })}
                    </LayoutGrid>
                </Column>
            ))}
        </Column>
    );
}

export default function BadgeFigmaPage() {
    return (
        <Page name="Badge page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader name="Figma Header" gap={64} style={{ paddingBottom: 0, borderBottom: 0 }}>
                    <BadgeSchematic />
                    <Column
                        name="Header Text"
                        gap={24}
                        data-figma-color="--kendo-color-on-app-surface"
                        data-figma-sizing="fixed,hug"
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, system-ui, sans-serif', color: 'var(--kendo-color-on-app-surface)' }}
                    >
                        <h1 data-figma-name="Title">Badge</h1>
                        <HeaderDocumentation />
                        <p data-figma-name="Description">
                            Badges are visual indicators that represent statuses, notifications, and short messages.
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
                        background: 'var(--kendo-color-border-alt)',
                        opacity: 0.5,
                    }}
                />
            </Column>

            <Column name="Badge sections" gap={48}>
                <ComponentSet
                    name="Badge"
                    layout="grid"
                    columns={variantColumns.length + 1}
                    gap={32}
                    style={{ columnGap: 16 }}
                >
                    {sizes.map(({ value: size, label: sizeLabel }) => (
                        <PublicBadgeMatrix key={size} size={size} sizeLabel={sizeLabel} />
                    ))}
                </ComponentSet>
                <BaseBadgeExamples />
            </Column>
        </Page>
    );
}
