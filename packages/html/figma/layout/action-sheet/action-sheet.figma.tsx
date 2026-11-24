import type { CSSProperties, ReactElement, ReactNode } from 'react';
import { ActionSheet, ActionSheetFooter, ActionSheetHeader, ActionSheetItem, ActionSheetItems, ActionSheetView } from '../../../src/action-sheet';
import { Button } from '../../../src/button';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

type ItemState = 'hover' | 'focus' | 'disabled';
type ActionSheetType = 'Overview' | 'Basic';
type ItemStateFixture = {
    name: 'Normal' | 'Hover' | 'Focus' | 'Disabled';
    title: string;
    state?: ItemState;
};

const buttonIconVariant = 'Size=Medium, Fill Mode=Flat, Theme Color=Base, Content=Icon Only, State=Normal';
const buttonTextVariant = (themeColor: 'Primary' | 'Base') =>
    `Size=Medium, Fill Mode=Solid, Theme Color=${themeColor}, Content=Icon & Text, State=Normal`;

const iconButton = (icon: string, label: string) => (
    <Button
        variant="icon-button"
        size="medium"
        fillMode="flat"
        themeColor="base"
        icon={icon}
        endIcon={null}
        aria-label={label}
        data-figma-name="Button"
        data-figma-instance="Button"
        data-figma-instance-variant={buttonIconVariant}
    />
);

const titleBar = (identity: Record<string, string>, width?: number) => (
    <ActionSheetHeader
        title="Title"
        subtitle="Subtitle"
        actionsStart={iconButton('chevron-left', 'Back')}
        actionsEnd={iconButton('x', 'Close')}
        {...identity}
        {...(width ? { style: { boxSizing: 'border-box', width } } : {})}
    />
);

const footerButton = (text: string, themeColor: 'primary' | 'base') => (
    <Button
        size="medium"
        fillMode="solid"
        themeColor={themeColor}
        text={text}
        icon={null}
        endIcon={null}
        data-figma-name="Button"
        data-figma-instance="Button"
        data-figma-instance-variant={buttonTextVariant(themeColor === 'primary' ? 'Primary' : 'Base')}
    />
);

const actionSheetFooter = (identity: Record<string, string>, width?: number) => (
    <ActionSheetFooter
        alignment="stretched"
        {...identity}
        {...(width ? { style: { boxSizing: 'border-box', width } } : {})}
    >
        {footerButton('Confirm', 'primary')}
        {footerButton('Cancel', 'base')}
    </ActionSheetFooter>
);

function itemStateProps(state?: ItemState) {
    if (state === 'hover') return { hover: true };
    if (state === 'focus') return { focus: true };
    if (state === 'disabled') return { disabled: true };
    return {};
}

function renderItem(title: string, state?: ItemState, variant?: string) {
    return (
        <ActionSheetItem
            text={title}
            description="Subtitle"
            iconName="pencil"
            {...itemStateProps(state)}
            data-figma-name="_Base ActionSheet Item"
            data-figma-define="_Base ActionSheet Item"
            data-figma-component="ActionSheet Item"
            data-figma-variant={variant ? `State=${variant}` : undefined}
            style={{ width: 200 }}
        />
    );
}

function renderInActionSheetContext(view: ReactElement) {
    return (
        <div style={{ position: 'relative', transform: 'translateZ(0)', width: 200, height: 80 }}>
            <ActionSheet
                side="top"
                overlay={false}
                template={view}
                style={{
                    width: 'max-content',
                    maxWidth: 'max-content',
                    height: 'max-content',
                    maxHeight: 'max-content',
                } as CSSProperties}
            />
        </div>
    );
}

function renderItemInContext(item: ReactNode) {
    return renderInActionSheetContext(
        <ActionSheetView>
            <ActionSheetItems>{item}</ActionSheetItems>
        </ActionSheetView>
    );
}

const itemStates: ItemStateFixture[] = [
    { name: 'Normal', title: 'Title' },
    { name: 'Hover', title: 'Item', state: 'hover' },
    { name: 'Focus', title: 'Item', state: 'focus' },
    { name: 'Disabled', title: 'Title', state: 'disabled' },
] as const;

function renderListItems() {
    const identity = {
        'data-figma-name': 'ActionSheet Item',
        'data-figma-instance': 'ActionSheet Item',
        'data-figma-instance-variant': 'State=Normal',
    };

    return (
        <ActionSheetItems data-figma-name="List">
            <ActionSheetItem text="Title" description="Subtitle" iconName="pencil" {...identity} />
            <ActionSheetItem text="Title" description="Subtitle" iconName="pencil" {...identity} />
            <hr className="k-hr" data-figma-name="Separator" />
            <ActionSheetItem text="Title" description="Subtitle" iconName="pencil" {...identity} />
        </ActionSheetItems>
    );
}

function renderActionSheet(type: ActionSheetType) {
    const height = type === 'Overview' ? 340 : 194;
    const view = (
        <ActionSheetView
            {...(type === 'Overview' ? {
                header: titleBar({
                    'data-figma-name': 'ActionSheet TitleBar',
                    'data-figma-instance': 'ActionSheet TitleBar',
                }),
                footer: actionSheetFooter({
                    'data-figma-name': 'ActionSheet Footer',
                    'data-figma-instance': 'ActionSheet Footer',
                }),
            } : {})}
        >
            {renderListItems()}
        </ActionSheetView>
    );

    return (
        <div
            data-figma-name="ActionSheet"
            data-figma-component="ActionSheet"
            data-figma-variant={`Type=${type}`}
            style={{ position: 'relative', transform: 'translateZ(0)', width: 360, height }}
        >
            <ActionSheet
                overlay={false}
                template={view}
                style={{
                    width: '100%',
                    height: `${height}px`,
                    '--kendo-actionsheet-height': `${height}px`,
                    '--kendo-actionsheet-max-height': `${height}px`,
                } as CSSProperties}
            />
        </div>
    );
}

export default function ActionSheetFigmaPage() {
    return (
        <Page name="ActionSheet page" gap={96}>
            <PageHeader
                name="Figma Header"
                data-figma-sizing="hug,hug"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={32} align="start">
                        <Frame
                            name="components-actionsheet-schematic"
                            data-figma-fill="--kendo-color-base"
                            data-figma-sizing="fixed,fixed"
                            style={{
                                width: 360.5,
                                height: 266,
                                borderRadius: 24,
                                background: 'var(--kendo-color-base)',
                            }}
                        />
                        <Column
                            name="Header Text"
                            gap={24}
                            data-figma-color="--kendo-color-on-app-surface"
                            data-figma-sizing="fixed,hug"
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1 data-figma-name="Title">ActionSheet</h1>
                            <div data-figma-name="Documentation" data-figma-hidden="" aria-hidden="true">
                                <Icon icon="hyperlink-open" data-figma-name="Icon" aria-hidden="true" />
                                <span data-figma-name="Label">Documentation</span>
                            </div>
                            <p data-figma-name="Description" data-figma-hidden="" aria-hidden="true" />
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        data-figma-stroke="--kendo-color-border-alt 50%"
                        data-figma-stroke-weight="2"
                        data-figma-stretch=""
                        style={{
                            width: '100%',
                            height: 2,
                            opacity: 0.5,
                            background: 'var(--kendo-color-border-alt)',
                        }}
                    />
                </Column>
            </PageHeader>

            <ComponentSet name="ActionSheet Item" layout="row" gap={40}>
                {itemStates.map(({ name, title, state }) => (
                    <Example key={name} label={name}>
                        {renderItemInContext(renderItem(title, state, name))}
                    </Example>
                ))}
            </ComponentSet>

            <LayoutGrid name="ActionSheet standalone parts" columns={2} gap={64}>
                <Example label="ActionSheet TitleBar">
                    {titleBar({
                        'data-figma-name': 'ActionSheet TitleBar',
                        'data-figma-component': 'ActionSheet TitleBar',
                    }, 200)}
                </Example>
                <Example label="ActionSheet Footer">
                    {actionSheetFooter({
                        'data-figma-name': 'ActionSheet Footer',
                        'data-figma-component': 'ActionSheet Footer',
                    }, 200)}
                </Example>
            </LayoutGrid>

            <ComponentSet name="ActionSheet" layout="row" gap={40}>
                <Example label="ActionSheet - Overview">
                    {renderActionSheet('Overview')}
                </Example>
                <Example label="ActionSheet - Basic">
                    {renderActionSheet('Basic')}
                </Example>
            </ComponentSet>
        </Page>
    );
}
