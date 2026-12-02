import { Button } from '../../../src/button';
import { Icon } from '../../../src/icon';
import { TabStrip, TabStripContent, TabStripItem } from '../../../src/tabstrip';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import './tabstrip.css';

type Size = 'medium' | 'small' | 'large';
type SizeLabel = 'Medium' | 'Small' | 'Large';
type TabType = 'Active' | 'Inactive';
type TabState = 'Normal' | 'Hover' | 'Focus' | 'Disabled' | 'Focus Active';

type TabItemVariant = {
    size: Size;
    sizeLabel: SizeLabel;
    type: TabType;
    state: TabState;
};

type TabItemSize = {
    size: Size;
    label: SizeLabel;
};

type TabStripVariant = {
    orientation: 'Right' | 'Left' | 'Bottom' | 'Top' | 'Default';
    position?: 'right' | 'left' | 'bottom' | 'top';
    contentSize: {
        width: number;
        height: number;
    };
};

const description = 'TabStrips organize content into clickable tabs, enabling efficient navigation and space optimization.';
const panelCopy = 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Blandit Fusce Ornare Nunc Vulputate Suscipit Amet Donec Egestas. Fames Venenatis Cursus Neque, Vitae Quam Nec Dui Odio Luctus. Laoreet Adipiscing Euismod Ultricies Massa Orci Velit Non. Porttitor Nisl Tristique Facilisi Lorem Purus Pulvinar Vulputate Sed Pulvinar. Tincidunt Nam A, Tellus Odio. At Tincidunt Auctor Faucibus Elementum Id Amet Id. Pulvinar Augue Diam Nisl Id Aliquam Id. Duis Nam Auctor Faucibus Sed Ipsum. Ornare Vestibulum Quis Mi Porta. Elementum Vitae Volutpat Aenean Pretium, Ullamcorper Tortor Vulputate Lorem. Nunc Amet, Nibh Sagittis Sociis Tincidunt Arcu Turpis. Nullam Vitae Consequat Ligula Lectus Proin Facilisi Fermentum Lectus Amet.';
const buttonVariant = 'Size=Extra Small, Fill Mode=Flat, Theme Color=Base, Content=Icon Only, State=Normal';

const tabItemSizes: TabItemSize[] = [
    { size: 'medium', label: 'Medium' },
    { size: 'small', label: 'Small' },
    { size: 'large', label: 'Large' },
];

const tabItemVariants: TabItemVariant[] = [
    { size: 'medium', sizeLabel: 'Medium', type: 'Active', state: 'Normal' },
    { size: 'medium', sizeLabel: 'Medium', type: 'Inactive', state: 'Focus Active' },
    { size: 'medium', sizeLabel: 'Medium', type: 'Inactive', state: 'Disabled' },
    { size: 'medium', sizeLabel: 'Medium', type: 'Inactive', state: 'Focus' },
    { size: 'medium', sizeLabel: 'Medium', type: 'Inactive', state: 'Hover' },
    { size: 'medium', sizeLabel: 'Medium', type: 'Inactive', state: 'Normal' },
    { size: 'small', sizeLabel: 'Small', type: 'Inactive', state: 'Normal' },
    { size: 'small', sizeLabel: 'Small', type: 'Active', state: 'Normal' },
    { size: 'small', sizeLabel: 'Small', type: 'Inactive', state: 'Hover' },
    { size: 'small', sizeLabel: 'Small', type: 'Inactive', state: 'Focus' },
    { size: 'small', sizeLabel: 'Small', type: 'Inactive', state: 'Focus Active' },
    { size: 'small', sizeLabel: 'Small', type: 'Inactive', state: 'Disabled' },
    { size: 'large', sizeLabel: 'Large', type: 'Inactive', state: 'Normal' },
    { size: 'large', sizeLabel: 'Large', type: 'Active', state: 'Normal' },
    { size: 'large', sizeLabel: 'Large', type: 'Inactive', state: 'Hover' },
    { size: 'large', sizeLabel: 'Large', type: 'Inactive', state: 'Focus' },
    { size: 'large', sizeLabel: 'Large', type: 'Inactive', state: 'Focus Active' },
    { size: 'large', sizeLabel: 'Large', type: 'Inactive', state: 'Disabled' },
];

const tabStripVariants: TabStripVariant[] = [
    { orientation: 'Default', contentSize: { width: 256, height: 118 } },
    { orientation: 'Top', position: 'top', contentSize: { width: 256, height: 125 } },
    { orientation: 'Bottom', position: 'bottom', contentSize: { width: 256, height: 125 } },
    { orientation: 'Left', position: 'left', contentSize: { width: 202, height: 166 } },
    { orientation: 'Right', position: 'right', contentSize: { width: 202, height: 166 } },
];

function renderTabItem(
    variant: TabItemVariant,
    key: string,
    options: {
        instance?: boolean;
        first?: boolean;
        last?: boolean;
        component?: 'Tab Item' | '_Base Tab Item';
        componentVariant?: string;
    } = {},
) {
    const active = variant.type === 'Active' || variant.state === 'Focus Active';
    const focus = variant.state === 'Focus' || variant.state === 'Focus Active';

    return (
        <TabStripItem
            key={key}
            first={options.first}
            last={options.last}
            active={active}
            hover={variant.state === 'Hover'}
            focus={focus}
            disabled={variant.state === 'Disabled'}
            value="Tab"
            icon="globe"
            iconPosition="before"
            closable
            actions={(
                <Button
                    size="xsmall"
                    fillMode="flat"
                    icon="pin"
                    data-figma-name="Pin Button"
                    data-figma-instance="Button"
                    data-figma-instance-variant={buttonVariant}
                    data-figma-bool="Show Pin Button"
                />
            )}
            data-figma-name="Tab Item"
            data-figma-component={options.component}
            data-figma-variant={options.componentVariant}
            data-figma-instance={options.instance ? 'Tab Item' : undefined}
            data-figma-instance-variant={options.instance
                ? `Size=${variant.sizeLabel}, Type=${variant.type}, State=${variant.state}`
                : undefined}
        />
    );
}

function TabStripExample({ variant }: { variant: TabStripVariant }) {
    const items = Array.from({ length: 5 }, (_, index) => {
        const type = index === 0 ? 'Active' : 'Inactive';

        return renderTabItem({
            size: 'medium',
            sizeLabel: 'Medium',
            type,
            state: 'Normal',
        }, `${variant.orientation}-${index + 1}`, {
            instance: true,
            first: index === 0,
            last: index === 4,
        });
    });

    return (
        <Example label={variant.orientation} gap={12} columnSpan={variant.orientation === 'Default' ? 2 : undefined}>
            <TabStrip
                size="medium"
                position={variant.position}
                scrollable={false}
                style={{ width: 290 }}
                data-figma-name="TabStrip"
                data-figma-component="TabStrip"
                data-figma-variant={`Orientation=${variant.orientation}`}
                tabStripItems={items}
            >
                <TabStripContent
                    active
                    data-figma-name="TabStrip Content Slot"
                    data-figma-slot="TabStrip Content Slot"
                >
                    <div
                        data-figma-name="Text Area"
                        data-figma-sizing="fixed,fixed"
                        style={{
                            ...variant.contentSize,
                            overflow: 'hidden',
                        }}
                    >
                        {panelCopy}
                    </div>
                </TabStripContent>
            </TabStrip>
        </Example>
    );
}

function TabItemExample({ variant }: { variant: TabItemVariant }) {
    return (
        <TabStrip
            size={variant.size}
            tabStripItems={renderTabItem(variant, `${variant.sizeLabel}-${variant.type}-${variant.state}`, {
                component: 'Tab Item',
                componentVariant: `Size=${variant.sizeLabel}, Type=${variant.type}, State=${variant.state}`,
            })}
        />
    );
}

function TabItemSizeVariants({ size }: { size: TabItemSize }) {
    const variants = tabItemVariants.filter(({ sizeLabel }) => sizeLabel === size.label);
    const findVariant = (state: TabState, type: TabType = 'Inactive') =>
        variants.find((variant) => variant.state === state && variant.type === type);
    const normalActive = findVariant('Normal', 'Active');
    const focusActive = findVariant('Focus Active');

    return (
        <Example label={size.label} gap={16}>
            <LayoutGrid name={`${size.label} tab states`} columns={3} gap={24} align="center">
                <span />
                <div className="layout-caption">Inactive</div>
                <div className="layout-caption">Active</div>
                {([ 'Normal', 'Hover', 'Focus', 'Disabled' ] as TabState[]).map((state) => {
                    const inactive = findVariant(state);
                    const active = state === 'Normal' ? normalActive : state === 'Focus' ? focusActive : undefined;
                    return (
                        <Frame key={state} layout="grid" columns="subgrid" gap={24} align="center">
                            <div className="layout-caption">{state}</div>
                            {inactive ? <TabItemExample variant={inactive} /> : <span />}
                            {active ? <TabItemExample variant={active} /> : <span />}
                        </Frame>
                    );
                })}
            </LayoutGrid>
        </Example>
    );
}

function BaseTabItemExample({ size }: { size: TabItemSize }) {
    const variant: TabItemVariant = {
        size: size.size,
        sizeLabel: size.label,
        type: 'Inactive',
        state: 'Normal',
    };

    return (
        <Example label={size.label}>
            <TabStrip
                size={size.size}
                tabStripItems={renderTabItem(variant, `base-${size.label}`, {
                    component: '_Base Tab Item',
                    componentVariant: `Size=${size.label}`,
                })}
            />
        </Example>
    );
}

export default function TabStripFigmaPage() {
    return (
        <Page name="TabStrip page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    data-figma-sizing="hug,hug"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Frame
                        name="components-tabstrip-schematic"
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
                        <h1 data-figma-name="Title">TabStrip</h1>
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

            <Row name="Public component sets" gap={64} align="start">
                <ComponentSet name="Tab Item" layout="column" gap={32} padding={24}>
                    {tabItemSizes.map((size) => (
                        <TabItemSizeVariants key={size.label} size={size} />
                    ))}
                </ComponentSet>
                <ComponentSet name="TabStrip" layout="grid" columns={2} gap={32} padding={24}>
                    {tabStripVariants.map((variant) => (
                        <TabStripExample key={variant.orientation} variant={variant} />
                    ))}
                </ComponentSet>
            </Row>

            <ComponentSet name="_Base Tab Item" layout="row" gap={24} padding={24}>
                {tabItemSizes.map((size) => (
                    <BaseTabItemExample key={size.label} size={size} />
                ))}
            </ComponentSet>
        </Page>
    );
}
