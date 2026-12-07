import { Fragment } from 'react';
import { Drawer, DrawerItem, DrawerItemSeparator } from '../../../src/drawer';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader } from '../../shared/layout';
import './drawer.css';

const states = [ 'Normal', 'Hover', 'Selected', 'Focus', 'Disabled' ] as const;
const levels = [ '0', '1', '2', '3' ] as const;

type State = typeof states[number];
type DisplayMode = 'Expanded' | 'Mini';
type Level = typeof levels[number] | 'N/A';

const stateProps: Record<State, { hover?: boolean; focus?: boolean; selected?: boolean; disabled?: boolean }> = {
    Normal: {},
    Hover: { hover: true },
    Selected: { selected: true },
    Focus: { focus: true },
    Disabled: { disabled: true },
};

const itemVariants = [
    ...levels.map(level => ({ displayMode: 'Expanded' as const, level })),
    { displayMode: 'Mini' as const, level: 'N/A' as const },
];

type DrawerExampleItem = {
    key: string;
    text: string;
    icon: string;
    selected?: boolean;
};

const drawerItems: readonly DrawerExampleItem[] = [
    { key: 'inbox', text: 'Inbox', icon: 'inbox', selected: true },
    { key: 'notification', text: 'Notification', icon: 'bell' },
    { key: 'calendar', text: 'Calendar', icon: 'calendar' },
    { key: 'attachments', text: 'Attachments', icon: 'envelope-link' },
    { key: 'favorites', text: 'Favorites', icon: 'star' },
] as const;

function DrawerItemVariant({
    displayMode,
    level,
    state,
}: {
    displayMode: DisplayMode;
    level: Level;
    state: State;
}) {
    const mini = displayMode === 'Mini';
    const variant = `Display Mode=${displayMode}, Level=${level}, State=${state}`;

    return (
        <Drawer
            data-figma-component="Drawer Item"
            data-figma-name="Drawer Item"
            data-figma-variant={variant}
            mini={mini}
            expanded={!mini}
            width={mini ? undefined : '256px'}
            items={
                <DrawerItem
                    icon="inbox"
                    text="Drawer Item"
                    level={mini ? '' : level}
                    hasChildren
                    {...stateProps[state]}
                />
            }
        />
    );
}

function DrawerExample({ displayMode }: { displayMode: DisplayMode }) {
    const mini = displayMode === 'Mini';

    return (
        <Drawer
            data-figma-component="Drawer"
            data-figma-name="Drawer"
            data-figma-variant={`Display Mode=${displayMode}`}
            mini={mini}
            expanded={!mini}
            width={mini ? undefined : '256px'}
            items={
                <>
                    {drawerItems.map(({ key, text, icon, selected }, index) => (
                        <Fragment key={key}>
                            {index === 3 && <DrawerItemSeparator data-figma-name="Separator" />}
                            <DrawerItem
                                icon={icon}
                                text={text}
                                level={mini ? '' : '0'}
                                hasChildren
                                {...(selected && { selected })}
                            />
                        </Fragment>
                    ))}
                </>
            }
        />
    );
}

export default function DrawerFigmaPage() {
    return (
        <Page name="Drawer page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Header"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Column
                        name="Header text"
                        gap={24}
                        style={{ width: '100%', fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">Drawer</h1>
                        <a
                            data-figma-name="Link"
                            data-figma-instance="Link"
                            href="https://www.telerik.com/kendo-react-ui/components/layout/drawer"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                width: 'fit-content',
                                textDecoration: 'underline',
                            }}
                        >
                            <Icon
                                icon="hyperlink-open"
                                size="small"
                                data-figma-name="hyperlink-open"
                                data-figma-instance="hyperlink-open"
                                data-figma-instance-variant="Style=Outline"
                                data-figma-swap="Instance"
                            />
                            <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                                DOCUMENTATION
                            </span>
                        </a>
                        <p data-figma-name="Description">
                            Drawers add dismissible, collapsible, or permanently visible side panels for navigation or
                            additional content.
                        </p>
                    </Column>
                </PageHeader>
                <Frame
                    name="Figma Separator"
                    data-figma-instance="Figma Separator"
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

            <ComponentSet name="Drawer Item" layout="column" gap={24} padding={24}>
                {states.map(state => (
                    <LayoutGrid key={state} name={`${state} variants`} columns={5} gap={16} align="start">
                        {itemVariants.map(({ displayMode, level }) => (
                            <Example
                                key={`${displayMode}-${level}`}
                                label={`${displayMode} - Level ${level} - ${state}`}
                            >
                                <DrawerItemVariant displayMode={displayMode} level={level} state={state} />
                            </Example>
                        ))}
                    </LayoutGrid>
                ))}
            </ComponentSet>

            <ComponentSet name="Drawer" layout="row" gap={48} padding={24}>
                {(['Expanded', 'Mini'] as const).map(displayMode => (
                    <Example key={displayMode} label={`Drawer - ${displayMode}`}>
                        <DrawerExample displayMode={displayMode} />
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
