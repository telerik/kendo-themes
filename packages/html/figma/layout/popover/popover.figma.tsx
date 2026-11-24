import { ActionButtons } from '../../../src/action-buttons';
import { Button } from '../../../src/button';
import { Icon } from '../../../src/icon';
import { Popover } from '../../../src/popover';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';
import './popover.css';

type Callout = 'top' | 'bottom' | 'left' | 'right' | null;

type PopoverVariant = {
    callout: Callout;
    position: string;
    label: string;
};

const description = 'Popovers provide additional content and access to actionable elements within a popup.';
const buttonVariant = 'Size=Medium, Fill Mode=Solid, Theme Color=Base, Content=Text, State=Normal';
const popoverStyle = { width: '217px', position: 'relative' as const, overflow: 'visible' as const };

const variants: PopoverVariant[] = [
    { callout: 'left', position: 'Left', label: 'Left' },
    { callout: 'bottom', position: 'Bottom', label: 'Bottom' },
    { callout: 'right', position: 'Right', label: 'Right' },
    { callout: 'top', position: 'Top', label: 'Top' },
    { callout: null, position: 'N/A', label: 'No Callout' },
];

const partExamples = [
    { label: 'Popover Header', selector: '.k-popover-header', bodyHeight: 134 },
    { label: 'Popover Body', selector: '.k-popover-body', bodyHeight: 148 },
    { label: 'Popover Footer', selector: '.k-popover-actions', bodyHeight: 134 },
] as const;

function PopoverTitle() {
    return (
        <div>
            <span data-figma-name="Title" data-figma-text="Header Text">Popover Header</span>
            <span
                data-figma-name="Body"
                data-figma-text="Subheader Text"
                data-figma-hidden=""
                aria-hidden="true"
            >
                Subheader
            </span>
        </div>
    );
}

function PopoverBody({ height }: { height: number }) {
    return (
        <div
            data-figma-name="_Base Placeholder"
            data-figma-instance="_Base Placeholder"
            data-figma-slot-inside="Popover Body Content"
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
                height,
                backgroundColor: 'var(--kendo-color-base-subtle)',
                color: 'var(--kendo-color-subtle)',
            }}
        >
            <span data-figma-name="Content" data-figma-text="Text">Content Placeholder</span>
        </div>
    );
}

function PopoverActions({ instance }: { instance: boolean }) {
    return (
        <ActionButtons
            className="k-popover-actions"
            alignment="stretched"
            data-figma-instance={instance ? 'Popover Footer' : undefined}
            data-figma-name={instance ? 'Popover Footer' : undefined}
        >
            <Button
                size="medium"
                fillMode="solid"
                themeColor="base"
                icon={null}
                endIcon={null}
                text="Cancel"
                data-figma-name="Button"
                data-figma-instance="Button"
                data-figma-instance-variant={buttonVariant}
                data-figma-slot-inside="Popover Footer Slot"
            />
        </ActionButtons>
    );
}

function PopoverExample({
    id,
    bodyHeight,
    callout,
    variant,
    componentPart,
}: {
    id: string;
    bodyHeight: number;
    callout: Callout;
    variant?: string;
    componentPart?: string;
}) {
    const publicVariant = variant !== undefined;

    return (
        <Popover
            callout={callout}
            id={id}
            title={<PopoverTitle />}
            body={<PopoverBody height={bodyHeight} />}
            children={<PopoverActions instance={publicVariant} />}
            containerClassName="k-animation-container-relative"
            style={popoverStyle}
            data-figma-component={publicVariant ? 'Popover' : undefined}
            data-figma-variant={variant}
            data-figma-component-part={componentPart}
            data-figma-name="Popover"
            data-figma-slot-inside="Popover Slot"
        />
    );
}

function variantIdentity({ callout, position }: PopoverVariant) {
    return `Callout=${callout ? 'true' : 'false'}, Callout Position=${position}`;
}

export default function PopoverFigmaPage() {
    return (
        <Page name="Popover page" padding={128} gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    data-figma-sizing="hug,hug"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Frame
                        name="components-popover-schematic"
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
                        <h1 data-figma-name="Title">Popover</h1>
                        <Row
                            name="Documentation"
                            data-figma-color="--kendo-color-secondary"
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
                                data-figma-name="Icon"
                                aria-hidden="true"
                                style={{ width: 24, height: 24, fontSize: 24 }}
                            />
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

            <ComponentSet name="Popover" layout="grid" columns={5} gap={32} padding={24}>
                {variants.map((item) => {
                    const variant = variantIdentity(item);
                    return (
                        <Example key={variant} label={item.label}>
                            <PopoverExample
                                id={`popover-${item.position.toLowerCase().replace('/', '-')}`}
                                bodyHeight={134}
                                callout={item.callout}
                                variant={variant}
                            />
                        </Example>
                    );
                })}
            </ComponentSet>

            <Row name="Popover component parts" gap={32} align="start">
                {partExamples.map(({ label, selector, bodyHeight }) => (
                    <Example key={selector} label={label}>
                        <PopoverExample
                            id={`popover-part-${label.toLowerCase().replace(/ /g, '-')}`}
                            bodyHeight={bodyHeight}
                            callout={null}
                            componentPart={selector}
                        />
                    </Example>
                ))}
            </Row>
        </Page>
    );
}
