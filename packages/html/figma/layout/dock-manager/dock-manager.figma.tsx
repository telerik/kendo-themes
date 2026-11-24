import type { CSSProperties, ReactNode } from 'react';
import { Button } from '../../../src/button';
import {
    DockManagerSplitter,
    DockManagerToolbar,
    DockManagerUnpinnedPane,
    DockNavigator,
    PaneScrollable,
} from '../../../src/dock-manager';
import { SplitterPane, SplitterSplitbar } from '../../../src/splitter';
import { TabStripContent, TabStripItem, TabStripNormal } from '../../../src/tabstrip';
import { Toolbar, ToolbarSeparator } from '../../../src/toolbar';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

const description = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.';

const buttonStates = [
    { label: 'Normal', props: {} },
    { label: 'Hover', props: { hover: true } },
    { label: 'Focus', props: { focus: true } },
    { label: 'Active', props: { active: true } },
    { label: 'Disabled', props: { disabled: true } },
];

function renderHiddenButtonLabel(state: string) {
    const inset = state === 'Normal' || state === 'Disabled' ? [ 30, 8 ] : [ 22, 0 ];

    return (
        <span
            data-figma-name="_Base Button Label"
            data-figma-instance="_Base Button Label"
            data-figma-hidden=""
            aria-hidden="true"
            hidden
            style={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'absolute',
                left: inset[0],
                top: inset[1],
                width: 41,
                height: 20,
                visibility: 'hidden',
                pointerEvents: 'none',
            }}
        >
            <span data-figma-name="Label" data-figma-bool="Show Label" data-figma-text="Text">Action</span>
            <span
                data-figma-name="Number"
                data-figma-bool="Show Number"
                data-figma-hidden=""
                aria-hidden="true"
                hidden
                style={{ display: 'inline-flex', position: 'absolute', left: 51, top: 4, width: 16, height: 16, visibility: 'hidden' }}
            >
                <span data-figma-name="Number" data-figma-text="Number Text">1</span>
            </span>
        </span>
    );
}

function renderButtonVariant({ label, props }: (typeof buttonStates)[number]) {
    return (
        <Example key={label} label={label}>
            <div
                data-figma-component="DockManager Button"
                data-figma-variant={`State=${label}`}
                data-figma-name="Floating Button"
                style={{ position: 'relative', display: 'inline-flex' }}
            >
                <Button
                    aria-label="Dock manager"
                    variant="icon-button"
                    size="medium"
                    rounded="none"
                    fillMode="outline"
                    themeColor="primary"
                    icon="window"
                    iconSize="large"
                    {...props}
                />
                {renderHiddenButtonLabel(label)}
            </div>
        </Example>
    );
}

function tabActions() {
    return (
        <>
            <Button as="span" fillMode="flat" size="xsmall" icon="pin" aria-hidden="true" />
            <Button as="span" fillMode="flat" size="xsmall" icon="more-vertical" aria-hidden="true" />
        </>
    );
}

const paneVariants = [
    {
        state: 'Pinned One',
        orientation: 'horizontal' as const,
        hiddenSplitbar: true,
        content: <PaneScrollable data-figma-name="Pane" title="Pane Title">File 1</PaneScrollable>,
    },
    {
        state: 'Pinned Multiple',
        orientation: 'horizontal' as const,
        hiddenSplitbar: true,
        content: (
            <TabStripNormal
                data-figma-name="TabStrip"
                style={{ height: '100%' }}
                tabStripItems={
                    <>
                        <TabStripItem first value="Properties" active actions={tabActions()} />
                        <TabStripItem last value="History" actions={tabActions()} />
                    </>
                }
            >
                <TabStripContent active>Properties content.</TabStripContent>
            </TabStripNormal>
        ),
    },
    {
        state: 'Unpinned Vertical',
        orientation: 'horizontal' as const,
        hiddenSplitbar: false,
        content: <PaneScrollable data-figma-name="Pane" title="Tools">Some tools.</PaneScrollable>,
    },
    {
        state: 'Unpinned Horizontal',
        orientation: 'vertical' as const,
        hiddenSplitbar: true,
        content: <PaneScrollable data-figma-name="Pane" title="Layers">Layers content.</PaneScrollable>,
    },
];

function renderPaneVariant({ state, orientation, hiddenSplitbar, content }: (typeof paneVariants)[number]) {
    return (
        <Example key={state} label={`Pane/ ${state}`}>
            <DockManagerSplitter
                data-figma-component="DockManager Pane"
                data-figma-variant={`State=${state}`}
                data-figma-name="DockManager Pane"
                orientation={orientation}
                style={{ position: 'relative', width: 360, height: 300 }}
                panes={[
                    <SplitterPane
                        key="pane"
                        flex
                        pinned={state.startsWith('Pinned')}
                        unpinned={state.startsWith('Unpinned')}
                        style={{ minWidth: 0, minHeight: 0 }}
                    >
                        {content}
                    </SplitterPane>,
                ]}
            >
                <SplitterSplitbar
                    data-figma-name="Splitbar"
                    data-figma-hidden={hiddenSplitbar ? '' : undefined}
                    aria-hidden={hiddenSplitbar ? 'true' : undefined}
                    orientation={orientation}
                    draggable={false}
                    style={{
                        position: 'absolute',
                        ...(orientation === 'horizontal'
                            ? { top: 0, right: 0, height: '100%' }
                            : { bottom: 0, left: 0, width: '100%' }),
                        ...(hiddenSplitbar ? { visibility: 'hidden', pointerEvents: 'none' } : {}),
                    }}
                />
            </DockManagerSplitter>
        </Example>
    );
}

function toolbarItems(vertical = false) {
    const button = (key: string) => <Button key={key} fillMode="flat" size="small">Pane Title</Button>;
    const separator = (key: string) => (
        <ToolbarSeparator key={key} className={vertical ? 'k-separator-horizontal' : undefined} />
    );

    return vertical
        ? [ button('pane-1'), separator('separator-1'), button('pane-2') ]
        : [ button('pane-1'), separator('separator-1'), button('pane-2'), separator('separator-2'), button('pane-3') ];
}

function renderToolbarPane(
    orientation: 'horizontal' | 'vertical',
    hiddenSplitbar: boolean,
    content: ReactNode,
    style: CSSProperties,
) {
    return (
        <DockManagerSplitter
            orientation={orientation}
            style={{ position: 'relative', flex: '1 1 auto', minWidth: 0, minHeight: 0, ...style }}
            panes={[
                <SplitterPane key="pane" flex style={{ minWidth: 0, minHeight: 0 }}>
                    {content}
                </SplitterPane>,
            ]}
        >
            <SplitterSplitbar
                data-figma-name="Splitbar"
                data-figma-hidden={hiddenSplitbar ? '' : undefined}
                aria-hidden={hiddenSplitbar ? 'true' : undefined}
                orientation={orientation}
                draggable={false}
                style={{
                    position: 'absolute',
                    ...(orientation === 'horizontal'
                        ? { top: 0, right: 0, height: '100%' }
                        : { bottom: 0, left: 0, width: '100%' }),
                    ...(hiddenSplitbar ? { visibility: 'hidden', pointerEvents: 'none' } : {}),
                }}
            />
        </DockManagerSplitter>
    );
}

const toolbarVariants = [
    {
        position: 'Vertical Left Collapsed',
        width: 50,
        height: 600,
        render: () => (
            <DockManagerToolbar
                data-figma-name="DockManager Toolbar"
                className="k-toolbar-left"
                toolbarItems={toolbarItems(true)}
                style={{ width: 50, height: 600 }}
            />
        ),
    },
    {
        position: 'Vertical Right Collapsed',
        width: 50,
        height: 600,
        render: () => (
            <DockManagerToolbar
                data-figma-name="DockManager Toolbar"
                className="k-toolbar-right"
                toolbarItems={toolbarItems(true)}
                style={{ width: 50, height: 600 }}
            />
        ),
    },
    {
        position: 'Vertical Left Expanded',
        width: 336,
        height: 600,
        render: () => (
            <div style={{ display: 'flex', position: 'relative', width: 336, height: 600 }}>
                <DockManagerToolbar
                    data-figma-name="DockManager Toolbar"
                    className="k-toolbar-left"
                    toolbarItems={toolbarItems(true)}
                    style={{ width: 50, height: '100%', flex: 'none' }}
                />
                {renderToolbarPane(
                    'horizontal',
                    false,
                    <PaneScrollable data-figma-name="Pane" title="Pane Title">Some tools.</PaneScrollable>,
                    { height: '100%' },
                )}
            </div>
        ),
    },
    {
        position: 'Horizontal Collapsed',
        width: 600,
        height: 50,
        render: () => (
            <Toolbar style={{ width: 600, height: 50 }}>
                {toolbarItems()}
            </Toolbar>
        ),
    },
    {
        position: 'Horizontal Bottom Expanded',
        width: 600,
        height: 350,
        render: () => (
            <div style={{ display: 'flex', flexDirection: 'column', position: 'relative', width: 600, height: 350 }}>
                {renderToolbarPane(
                    'vertical',
                    true,
                    <PaneScrollable data-figma-name="Pane" title="Pane Title">Properties content.</PaneScrollable>,
                    { width: '100%', height: 300 },
                )}
                <Toolbar style={{ width: 600, height: 50, flex: 'none' }}>
                    {toolbarItems()}
                </Toolbar>
            </div>
        ),
    },
];

function renderToolbarVariant({ position, width, height, render }: (typeof toolbarVariants)[number]) {
    return (
        <Example key={position} label={position}>
            <div
                data-figma-component="DockManager Toolbar"
                data-figma-variant={`Position=${position}`}
                data-figma-name="DockManager Toolbar"
                style={{ position: 'relative', width, height }}
            >
                {render()}
            </div>
        </Example>
    );
}

function PageHeaderContent() {
    return (
        <Column name="Header Text" gap={24} style={{ width: 1050, fontFamily: 'Roboto, Inter, system-ui, sans-serif' }}>
            <h1 data-figma-name="Title">DockManager</h1>
            <div
                data-figma-name="Documentation"
                data-figma-hidden=""
                data-figma-color="--kendo-color-secondary"
                data-figma-sizing="hug,hug"
                aria-hidden="true"
                hidden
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
                <svg
                    data-figma-name="Icon"
                    viewBox="0 0 24 24"
                    style={{ width: 24, height: 24, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }}
                >
                    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                </svg>
                <span data-figma-name="Label">Documentation</span>
            </div>
            <p data-figma-name="Description" data-figma-hidden="" aria-hidden="true" hidden>
                {description}
            </p>
        </Column>
    );
}

export default function DockManagerFigma() {
    return (
        <Page name="DockManager page" gap={96}>
            <PageHeader name="Header" gap={64}>
                <Frame
                    name="components-dockmanager-schematic"
                    data-figma-fill="--kendo-color-base"
                    data-figma-sizing="fixed,fixed"
                    style={{
                        width: 471.75,
                        height: 266,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <PageHeaderContent />
            </PageHeader>

            <Row name="DockManager component sets" gap={64} align="start">
                <Column gap={64} align="start">
                    <ComponentSet name="DockManager Pane" layout="grid" columns={2} gap={32}>
                        {paneVariants.map(renderPaneVariant)}
                    </ComponentSet>
                    <ComponentSet name="DockManager Button" layout="row" gap={32}>
                        {buttonStates.map(renderButtonVariant)}
                    </ComponentSet>
                </Column>

                <ComponentSet name="DockManager Toolbar" layout="grid" columns={2} gap={32}>
                    {toolbarVariants.map(renderToolbarVariant)}
                </ComponentSet>
            </Row>

            <Row name="DockManager examples" gap={64} align="start">
                <Example label="Dock Manager Navigator">
                    {/* Fluent and Material indicators are 40px each, so their native 3x3 grid needs 120px. */}
                    <Frame
                        name="Dock Manager Navigator host"
                        style={{ position: 'relative', width: 120, height: 120 }}
                    >
                        <DockNavigator
                            data-figma-name="Dock Manager Navigator"
                            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                        />
                    </Frame>
                </Example>
                <Example label="Dock Manager">
                    <DockManagerUnpinnedPane
                        data-figma-name="DockManager"
                        style={{ width: 712, height: 534 }}
                    />
                </Example>
            </Row>
        </Page>
    );
}
