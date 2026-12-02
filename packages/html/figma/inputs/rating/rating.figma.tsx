import { Icon } from '../../../src/icon';
import { Rating, RatingItem } from '../../../src/rating';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

type RatingItemState =
    | 'Normal'
    | 'Hover'
    | 'Selected'
    | 'Disabled'
    | 'Selected Disabled'
    | 'Read-only';

type RatingItemVariant = {
    halfPrecision: boolean;
    state: RatingItemState;
    value: number;
    iconType: 'outline' | 'solid' | 'split';
    label: string;
    selected?: boolean;
    hover?: boolean;
    disabled?: boolean;
    readonly?: boolean;
};

const ratingItemVariants: RatingItemVariant[] = [
    { halfPrecision: false, state: 'Normal', value: 0, iconType: 'outline', label: 'Normal' },
    { halfPrecision: false, state: 'Hover', value: 1, iconType: 'solid', label: 'Hover', selected: true, hover: true },
    { halfPrecision: false, state: 'Selected', value: 1, iconType: 'solid', label: 'Selected', selected: true },
    { halfPrecision: true, state: 'Normal', value: 0.5, iconType: 'split', label: 'Half Precision', selected: true },
    { halfPrecision: false, state: 'Disabled', value: 0, iconType: 'outline', label: 'Disabled', disabled: true },
    { halfPrecision: false, state: 'Selected Disabled', value: 1, iconType: 'solid', label: 'Disabled', selected: true, disabled: true },
    { halfPrecision: true, state: 'Disabled', value: 0.5, iconType: 'split', label: 'Disabled', selected: true, disabled: true },
    { halfPrecision: false, state: 'Read-only', value: 1, iconType: 'solid', label: 'Read-Only', selected: true, readonly: true },
];

function RatingItemContext({ variant }: { variant: RatingItemVariant }) {
    const disabled = Boolean(variant.disabled);
    const readOnly = Boolean(variant.readonly);

    return (
        <span
            aria-label="Rating"
            aria-valuenow={variant.value}
            aria-valuemin={0}
            aria-valuemax={5}
            aria-disabled={disabled ? 'true' : undefined}
            aria-readonly={readOnly ? 'true' : undefined}
            className={`k-rating${readOnly ? ' k-readonly' : ''}`}
            data-figma-name="Rating"
            role="slider"
            tabIndex={disabled ? undefined : 0}
        >
            <span className="k-rating-container">
                <RatingItem
                    data-figma-component="Rating Item"
                    data-figma-name="Rating Item"
                    data-figma-variant={`Half Precision=${variant.halfPrecision}, State=${variant.state}`}
                    disabled={variant.disabled}
                    hover={variant.hover}
                    iconType={variant.iconType}
                    selected={variant.selected}
                />
            </span>
        </span>
    );
}

export default function RatingFigmaPage() {
    return (
        <Page name="Rating page" gap={96}>
            <PageHeader
                name="Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="Rating schematic"
                            align="center"
                            data-figma-fill="--kendo-color-base"
                            data-figma-stroke="--kendo-color-border-alt"
                            data-figma-stroke-weight="1.462"
                            style={{
                                width: 496.923,
                                height: 266,
                                position: 'relative',
                                borderRadius: 24,
                                background: 'var(--kendo-color-base)',
                                boxShadow: 'inset 0 0 0 1.462px var(--kendo-color-border-alt)',
                            }}
                        >
                            <Frame
                                name="Rating illustration (out of scope)"
                                data-figma-fill="--kendo-color-app-surface"
                                data-figma-stroke="--kendo-color-border-alt"
                                data-figma-stroke-weight="1"
                                style={{
                                    position: 'absolute',
                                    left: 73.077,
                                    top: 97.923,
                                    width: 350.769,
                                    height: 70.154,
                                    background: 'var(--kendo-color-app-surface)',
                                    boxShadow: 'inset 0 0 0 1px var(--kendo-color-border-alt)',
                                }}
                            />
                        </Frame>
                        <Column
                            name="Header text"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1 data-figma-name="Title">Rating</h1>
                            <a
                                data-figma-name="Documentation"
                                href="https://www.telerik.com/kendo-react-ui/components/inputs/rating"
                            >
                                <Icon icon="hyperlink-open" size="small" variant="outline" data-figma-name="Icon" />
                                <span data-figma-name="Label" data-figma-text="DOCUMENTATION">
                                    DOCUMENTATION
                                </span>
                            </a>
                            <p data-figma-name="Description">
                                The Rating component displays a score within a defined range and provides an intuitive way for users to give feedback.
                            </p>
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        data-figma-stroke="--kendo-color-border-alt 50%"
                        data-figma-stroke-weight="2"
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                            opacity: 0.5,
                        }}
                    />
                </Column>
            </PageHeader>

            <Row name="Rating examples" gap={96} align="start">
                <ComponentSet name="Rating Item" layout="column" gap={16} padding={24}>
                    {ratingItemVariants.map(variant => (
                        <Row
                            key={`${variant.halfPrecision}-${variant.state}`}
                            name={`Half Precision=${variant.halfPrecision}, State=${variant.state}`}
                            gap={24}
                            align="center"
                        >
                            <Example
                                label={variant.label}
                                gap={0}
                                style={{ width: 120, alignItems: 'flex-end' }}
                            />
                            <RatingItemContext variant={variant} />
                        </Row>
                    ))}
                </ComponentSet>
                <Example label="Rating" gap={16}>
                    <Rating
                        aria-label="Rating"
                        data-figma-name="Rating"
                        max={5}
                        value={3.5}
                    />
                </Example>
            </Row>
        </Page>
    );
}
