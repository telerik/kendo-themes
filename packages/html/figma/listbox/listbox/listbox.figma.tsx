import type { ReactElement } from 'react';
import { Button } from '../../../src/button';
import { Icon } from '../../../src/icon';
import { ListItem } from '../../../src/list';
import { ListBox } from '../../../src/listbox';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

const listHeight = 348;
const listFrameHeight = 376;
const labelHeight = 28;
const listGap = 8;
const toolbarWidth = 38;

const actions = [
    { icon: 'chevron-up', label: 'Move up', disabled: true },
    { icon: 'chevron-down', label: 'Move down', disabled: false },
    { icon: 'chevron-right', label: 'Move right', disabled: false },
    { icon: 'chevron-left', label: 'Move left', disabled: true },
    { icon: 'chevron-double-right', label: 'Move all right', disabled: false },
    { icon: 'chevron-double-left', label: 'Move all left', disabled: true },
    { icon: 'x', label: 'Remove', disabled: false },
] as const;

const renderItems = (
    prefix: string,
    count: number,
    selectedIndex: number | null,
    iconBeforeIndex: number | null,
) => Array.from({ length: count }, (_, index) => {
    const id = `${prefix}-item-${index + 1}`;
    const selected = index === selectedIndex;
    const iconBeforeVisible = index === iconBeforeIndex;

    return (
        <ListItem
            key={id}
            id={id}
            selected={selected}
            iconName={iconBeforeVisible ? 'clipboard' : undefined}
            text="List Item"
            data-figma-name="List Item"
            data-figma-instance="List Item"
            data-figma-instance-variant={`Size=Medium, State=${selected ? 'Selected' : 'Normal'}`}
        />
    );
});

const renderList = (id: string, width: number, items: ReactElement[]) => (
    <Column name="List" gap={0} style={{ width, height: listFrameHeight, flex: 'none' }}>
        <div
            data-figma-name="Label"
            style={{
                boxSizing: 'border-box',
                width,
                height: labelHeight,
                flex: 'none',
                fontFamily: 'Roboto, sans-serif',
                fontSize: 16,
                fontWeight: 400,
                lineHeight: '24px',
            }}
        >
            Label
        </div>
        <ListBox
            id={id}
            size="medium"
            aria-label="Label"
            data-listbox-control={id}
            style={{ boxSizing: 'border-box', width, height: listHeight, flex: 'none' }}
        >
            {items}
        </ListBox>
    </Column>
);

const renderToolbar = (listboxId: string) => (
    <div
        className="k-listbox-actions"
        data-figma-name="List Toolbar"
        data-listbox-toolbar={listboxId}
        role="toolbar"
        aria-label="ListBox actions"
        aria-controls={`${listboxId}-list`}
        style={{
            boxSizing: 'border-box',
            display: 'flex',
            flex: 'none',
            flexDirection: 'column',
            width: toolbarWidth,
            minHeight: listFrameHeight,
            paddingTop: labelHeight,
        }}
    >
        {actions.map(({ icon, label, disabled }) => (
            <Button
                key={`${listboxId}-${icon}`}
                data-figma-name="Button"
                data-figma-instance="Button"
                data-figma-instance-variant={`Size=Medium, Fill Mode=Solid, Theme Color=Base, Content=Icon Only, State=${disabled ? 'Disabled' : 'Normal'}`}
                size="medium"
                fillMode="solid"
                themeColor="base"
                icon={icon}
                endIcon={null}
                disabled={disabled}
                aria-label={label}
            />
        ))}
    </div>
);

export default function ListBoxFigmaPage() {
    return (
        <Page
            name="ListBox page"
            gap={96}
            style={{ width: 1866, boxSizing: 'border-box' }}
        >
            <PageHeader name="Header" gap={64}>
                <Frame
                    name="Illustration placeholder"
                    aria-hidden="true"
                    data-figma-fill="--kendo-color-base"
                    style={{
                        width: 496.923,
                        height: 266,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <Column
                    name="Header text"
                    gap={24}
                    style={{
                        width: 1050,
                        fontFamily: 'Roboto, Inter, system-ui, sans-serif',
                        color: 'var(--kendo-color-on-app-surface)',
                    }}
                >
                    <h1 data-figma-name="Title">ListBox</h1>
                    <div
                        data-figma-name="Documentation"
                        data-figma-color="--kendo-color-secondary"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            height: 28,
                            width: 'fit-content',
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
                        <span data-figma-name="Label">Documentation</span>
                    </div>
                    <p data-figma-name="Description">
                        The ListBox component displays a list of items and allows selection,
                        reordering, and transfer between two or more list boxes.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet name="ListBox" layout="column" gap={64}>
                <Example label="Single ListBox" gap={16}>
                    <Row
                        name="Type=Default"
                        data-figma-component="ListBox"
                        data-figma-variant="Type=Default"
                        className="k-listbox"
                        align="start"
                        gap={listGap}
                        style={{ width: 662, height: 'auto', minHeight: listFrameHeight }}
                    >
                        {renderList(
                            'listbox-single-left',
                            305,
                            renderItems('listbox-single-left', 7, 0, 0),
                        )}
                        {renderToolbar('listbox-single-left')}
                        {renderList(
                            'listbox-single-right',
                            303,
                            renderItems('listbox-single-right', 0, null, null),
                        )}
                    </Row>
                </Example>

                <Example label="Multiple ListBox" gap={16}>
                    <Row
                        name="Type=Multiple"
                        data-figma-component="ListBox"
                        data-figma-variant="Type=Multiple"
                        className="k-listbox"
                        align="start"
                        gap={listGap}
                        style={{ width: 654, height: 'auto', minHeight: listFrameHeight }}
                    >
                        {renderList(
                            'listbox-multiple-left',
                            182,
                            renderItems('listbox-multiple-left', 2, null, null),
                        )}
                        {renderToolbar('listbox-multiple-left')}
                        {renderList(
                            'listbox-multiple-center',
                            182,
                            renderItems('listbox-multiple-center', 2, null, null),
                        )}
                        {renderToolbar('listbox-multiple-center')}
                        {renderList(
                            'listbox-multiple-right',
                            182,
                            renderItems('listbox-multiple-right', 2, null, null),
                        )}
                    </Row>
                </Example>
            </ComponentSet>
        </Page>
    );
}
