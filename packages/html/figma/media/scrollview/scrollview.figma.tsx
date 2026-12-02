import { Icon } from '../../../src/icon';
import { ScrollView, ScrollViewNavigationArrow, ScrollViewPagerItem } from '../../../src/scrollview';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const pagerVariants = [
    { state: 'Normal', selected: false, hover: false, focus: false },
    { state: 'Hover', selected: false, hover: true, focus: false },
    { state: 'Focus', selected: false, hover: false, focus: true },
    { state: 'Selected', selected: true, hover: false, focus: false },
    { state: 'Selected / Hover', selected: true, hover: true, focus: false },
    { state: 'Selected / Focus', selected: true, hover: false, focus: true },
] as const;

const arrowVariants = [
    { direction: 'Right', nativeDirection: 'next', state: 'Normal', hover: false },
    { direction: 'Right', nativeDirection: 'next', state: 'Hover', hover: true },
    { direction: 'Left', nativeDirection: 'previous', state: 'Normal', hover: false },
    { direction: 'Left', nativeDirection: 'previous', state: 'Hover', hover: true },
] as const;

const scrollViewVariants = [
    { themeColor: 'Default', mode: 'normal' },
    { themeColor: 'Light', mode: 'light' },
    { themeColor: 'Dark', mode: 'dark' },
] as const;

function PagerItemExample({
    state,
    selected,
    hover,
    focus,
}: (typeof pagerVariants)[number]) {
    return (
        <Example label={state}>
            <div
                className="k-scrollview-nav"
                data-figma-component="Pager Item"
                data-figma-variant={`State=${state}`}
                data-figma-name="Pager Item"
            >
                <ScrollViewPagerItem
                    selected={selected}
                    hover={hover}
                    focus={focus}
                    data-figma-name="_Base Pager Item"
                />
            </div>
        </Example>
    );
}

function NavigationArrowExample({
    direction,
    nativeDirection,
    state,
    hover,
}: (typeof arrowVariants)[number]) {
    return (
        <Example label={`${direction} / ${state}`}>
            <div
                data-figma-name="Navigation Arrow neutral contrast host"
                data-figma-fill="--kendo-color-subtle"
                style={{
                    position: 'relative',
                    width: 64,
                    height: 64,
                    background: 'var(--kendo-color-subtle)',
                }}
            >
                <ScrollViewNavigationArrow
                    direction={nativeDirection}
                    rtl={false}
                    hover={hover}
                    role="button"
                    aria-label={direction === 'Left' ? 'Previous' : 'Next'}
                    data-figma-component="Navigation Arrows"
                    data-figma-variant={`Direction=${direction}, State=${state}`}
                    data-figma-name="Navigation Arrows"
                />
            </div>
        </Example>
    );
}

function ScrollViewSchematic() {
    return (
        <Frame
            name="components-scrollview-schematic"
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
    );
}

function HeaderDocumentation() {
    return (
        <Row
            name="Documentation"
            gap={8}
            align="center"
            data-figma-color="--kendo-color-secondary"
            data-figma-sizing="hug,hug"
            style={{
                height: 28,
                fontSize: 20,
                lineHeight: 1.42,
                textTransform: 'uppercase',
                textDecoration: 'underline',
                color: 'var(--kendo-color-secondary)',
            }}
        >
            <Icon
                icon="hyperlink-open"
                size="small"
                data-figma-name="Icon"
                aria-hidden="true"
                style={{ width: 24, height: 24 }}
            />
            <span data-figma-name="Label" data-figma-text="DOCUMENTATION">
                DOCUMENTATION
            </span>
        </Row>
    );
}

function ScrollViewExample({
    themeColor,
    mode,
}: {
    themeColor: (typeof scrollViewVariants)[number]['themeColor'];
    mode: (typeof scrollViewVariants)[number]['mode'];
}) {
    return (
        <Example label={themeColor}>
            <ScrollView
                data-figma-component="ScrollView"
                data-figma-variant={`Theme Color=${themeColor}`}
                data-figma-name="ScrollView"
                mode={mode}
                className="k-bg-primary-subtle"
                views={9}
                currentView={5}
                animate
                arrows
                pager
                style={{ width: 312, height: 298 }}
            />
        </Example>
    );
}

export default function ScrollViewFigmaPage() {
    return (
        <Page name="ScrollView page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader name="Figma Header" gap={64} align="center" style={{ paddingBottom: 0, borderBottom: 0 }}>
                    <ScrollViewSchematic />
                    <Column
                        name="Header Text"
                        gap={24}
                        data-figma-color="--kendo-color-on-app-surface"
                        data-figma-sizing="fixed,hug"
                        style={{
                            width: 1050,
                            fontFamily: 'Roboto, Inter, system-ui, sans-serif',
                            color: 'var(--kendo-color-on-app-surface)',
                        }}
                    >
                        <h1 data-figma-name="Title">ScrollView</h1>
                        <HeaderDocumentation />
                        <p data-figma-name="Description">
                            The ScrollView component displays a collection of views that you can change through scrolling.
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

            <ComponentSet name="Pager Item" layout="column" gap={24}>
                <LayoutGrid name="Pager Item states" columns={6} gap={32} align="start">
                    {pagerVariants.map(variant => (
                        <PagerItemExample key={variant.state} {...variant} />
                    ))}
                </LayoutGrid>
            </ComponentSet>

            <ComponentSet name="Navigation Arrows" layout="column" gap={24} data-figma-set-on-top="">
                <LayoutGrid name="Navigation Arrows direction and state variants" columns={4} gap={32} align="start">
                    {arrowVariants.map(variant => (
                        <NavigationArrowExample
                            key={`${variant.direction}-${variant.state}`}
                            {...variant}
                        />
                    ))}
                </LayoutGrid>
            </ComponentSet>

            <ComponentSet name="ScrollView" layout="column" gap={24}>
                <LayoutGrid name="ScrollView theme variants" columns={3} gap={32} align="start">
                    {scrollViewVariants.map(variant => (
                        <ScrollViewExample key={variant.themeColor} {...variant} />
                    ))}
                </LayoutGrid>
            </ComponentSet>
        </Page>
    );
}
