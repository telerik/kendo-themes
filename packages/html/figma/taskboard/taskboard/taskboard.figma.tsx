import { Button } from '../../../src/button';
import { CardBody, CardHeader, CardMedia } from '../../../src/card';
import { Icon } from '../../../src/icon';
import { FormField, FormNormal } from '../../../src/form';
import { Menu, MenuItem } from '../../../src/menu';
import { Popup } from '../../../src/popup';
import { Searchbox } from '../../../src/searchbox';
import { TaskBoard, TaskBoardCard, TaskBoardColumn, TaskBoardPane, TaskBoardToolbar } from '../../../src/taskboard';
import { Textarea } from '../../../src/textarea';
import { Textbox } from '../../../src/textbox';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import './taskboard.css';

type CardState = 'Normal' | 'Hover' | 'Focus' | 'Selected';
type ColumnHeaderMode = 'Default' | 'Edit';

const cardStates: CardState[] = [ 'Normal', 'Hover', 'Focus', 'Selected' ];
const buttonVariant = 'Size=Extra Small, Fill Mode=Flat, Theme Color=Base, Content=Icon Only, State=Normal';
const cardBodyText = 'Some Quick Example Text To Build On The Card Title And Make Up The Bulk Of The Card Content.';

function cardParts() {
    return (
        <>
            <CardHeader
                className="k-hbox"
                data-figma-name="Card Header"
                data-figma-instance="Card Header"
            >
                <a
                    className="k-card-title k-link"
                    data-figma-name="Title"
                    data-figma-text="Header Text"
                >
                    Card Header
                </a>
                <span className="k-spacer" />
                <span className="k-card-header-actions">
                    <Button
                        className="k-taskboard-card-menu-button"
                        size="xsmall"
                        fillMode="flat"
                        themeColor="base"
                        icon="more-vertical"
                        aria-label="Card menu"
                        title="Card menu"
                        data-figma-instance="Button"
                        data-figma-instance-variant={buttonVariant}
                    />
                </span>
            </CardHeader>
            <CardBody
                className="k-pos-relative"
                data-figma-name="Card Body"
                data-figma-instance="Card Body"
            >
                <CardMedia
                    data-figma-name="Image"
                    data-figma-bool="Show Image"
                    data-figma-hidden=""
                    aria-hidden="true"
                />
                <p data-figma-name="Body" data-figma-text="Body Text">
                    {cardBodyText}
                </p>
            </CardBody>
        </>
    );
}

function taskboardCard(state: CardState, key: string, publicVariant = false) {
    const stateProps = {
        hover: state === 'Hover',
        focus: state === 'Focus',
        selected: state === 'Selected',
    };
    const identity = publicVariant
        ? {
            'data-figma-name': '_Base Taskboard Card',
            'data-figma-define': '_Base Taskboard Card',
        }
        : {
            'data-figma-instance': 'TaskBoard Card',
            'data-figma-instance-variant': `State=${state}`,
        };

    return (
        <TaskBoardCard
            key={key}
            style={{ width: 300 }}
            {...stateProps}
            {...identity}
        >
            {cardParts()}
        </TaskBoardCard>
    );
}

function columnActions() {
    return (
        <div className="k-taskboard-column-header-actions">
            <Button
                size="xsmall"
                fillMode="flat"
                themeColor="base"
                icon="pencil"
                aria-label="Edit column"
                title="Edit column"
                data-figma-instance="Button"
                data-figma-instance-variant={buttonVariant}
            />
            <Button
                size="xsmall"
                fillMode="flat"
                themeColor="base"
                icon="plus"
                aria-label="Add card"
                title="Add card"
                data-figma-instance="Button"
                data-figma-instance-variant={buttonVariant}
            />
            <Button
                size="xsmall"
                fillMode="flat"
                themeColor="base"
                icon="x"
                aria-label="Delete column"
                title="Delete column"
                data-figma-instance="Button"
                data-figma-instance-variant={buttonVariant}
            />
        </div>
    );
}

function columnHeader(mode: ColumnHeaderMode = 'Default') {
    return (
        <>
            {mode === 'Edit'
                ? (
                    <div
                        className="k-taskboard-column-header-text k-text-ellipsis"
                        data-figma-name="Column Title"
                        data-figma-text="Title"
                    >
                        <Textbox value="Input Value" aria-label="Column title" />
                    </div>
                )
                : (
                    <div
                        className="k-taskboard-column-header-text k-text-ellipsis"
                        data-figma-name="Column Title"
                        data-figma-text="Title"
                    >
                        Column Title
                    </div>
                )}
            <span className="k-spacer" />
            {columnActions()}
        </>
    );
}

function boardToolbar(instance = false) {
    return (
        <TaskBoardToolbar
            {...(instance
                ? { 'data-figma-instance': 'Header' }
                : { 'data-figma-define': 'Header' })}
        >
            <Button
                icon="plus"
                size="medium"
                fillMode="solid"
                themeColor="base"
                data-figma-instance="Button"
                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Theme Color=Base, Content=Icon & Text, State=Normal"
            >
                Add Column
            </Button>
            <span className="k-spacer" />
            <Searchbox placeholder="Placeholder" style={{ width: 160 }} aria-label="Search tasks" />
        </TaskBoardToolbar>
    );
}

function boardColumns(key: string) {
    return [ 0, 1, 2 ].map((columnIndex) => (
        <TaskBoardColumn
            key={`${key}-column-${columnIndex}`}
            data-figma-instance="TaskBoard Column"
            data-figma-instance-variant="State=Normal"
            header={columnHeader()}
        >
            {Array.from({ length: 5 }, (_, cardIndex) => taskboardCard(
                'Normal',
                `${key}-column-${columnIndex}-card-${cardIndex}`,
            ))}
        </TaskBoardColumn>
    ));
}

function taskboardPaneHeader(id: string) {
    return (
        <>
            <div className="k-taskboard-pane-header-text" id={id}>Pane Header Text</div>
            <span className="k-spacer" />
            <div className="k-taskboard-pane-header-actions">
                <Button size="xsmall" fillMode="flat" themeColor="base" icon="x" aria-label="Close" title="Close" />
            </div>
        </>
    );
}

function taskboardPaneFields(id: string) {
    return (
        <FormNormal formButtons={null} role="form" aria-labelledby={id}>
            <FormField label="Title" editor={<Textbox placeholder="Replace This Component." />} />
            <FormField label="Description" editor={<Textarea placeholder="Replace This Component." rows={1} />} />
        </FormNormal>
    );
}

function taskboardCardVariants() {
    return (
        <ComponentSet name="TaskBoard Card" layout="grid" columns={2} gap={32}>
            {cardStates.map((state) => (
                <Example key={state} label={state}>
                    <TaskBoard toolbar={<></>} style={{ width: 340 }}>
                        <TaskBoardColumn header={<></>} style={{ width: 318 }}>
                            <div
                                data-figma-component="TaskBoard Card"
                                data-figma-variant={`State=${state}`}
                                style={{ width: 300 }}
                            >
                                {taskboardCard(state, `public-${state}`, true)}
                            </div>
                        </TaskBoardColumn>
                    </TaskBoard>
                </Example>
            ))}
        </ComponentSet>
    );
}

function columnHeaderVariants() {
    return (
        <ComponentSet name="Column Header" layout="grid" columns={2} gap={32}>
            {([ 'Default', 'Edit' ] as ColumnHeaderMode[]).map((mode) => (
                <Example key={mode} label={mode}>
                    <TaskBoard toolbar={<></>} style={{ width: 358 }}>
                        <TaskBoardColumn
                            data-figma-component="Column Header"
                            data-figma-variant={`Mode=${mode}`}
                            data-figma-component-part=".k-taskboard-column-header"
                            edit={mode === 'Edit'}
                            header={columnHeader(mode)}
                            style={{ width: 318 }}
                        />
                    </TaskBoard>
                </Example>
            ))}
        </ComponentSet>
    );
}

function taskboardColumnVariants() {
    return (
        <ComponentSet name="TaskBoard Column" layout="grid" columns={2} gap={32}>
            {([ 'Normal', 'Focus' ] as const).map((state) => (
                <Example key={state} label={state}>
                    <TaskBoard toolbar={<></>} style={{ width: 358, height: 360 }}>
                        <TaskBoardColumn
                            data-figma-component="TaskBoard Column"
                            data-figma-variant={`State=${state}`}
                            className={state === 'Focus' ? 'k-focus' : undefined}
                            tabIndex={0}
                            header={columnHeader()}
                            style={{ width: 318, height: 320 }}
                        />
                    </TaskBoard>
                </Example>
            ))}
        </ComponentSet>
    );
}

function taskboardVariants() {
    return (
        <ComponentSet name="TaskBoard" layout="grid" columns={2} gap={64}>
            <Example label="Default">
                <TaskBoard
                    data-figma-component="TaskBoard"
                    data-figma-variant="Type=Default"
                    toolbar={boardToolbar(true)}
                    style={{ width: 992, height: 1014 }}
                >
                    {boardColumns('Default')}
                </TaskBoard>
            </Example>
            <Example label="Create New Card">
                <Frame
                    name="TaskBoard - Create New Card"
                    data-figma-component="TaskBoard"
                    data-figma-variant="Type=Create New Card"
                    style={{ position: 'relative', width: 992, height: 1014, overflow: 'hidden' }}
                >
                    <TaskBoard
                        data-figma-name="Taskboard Slot"
                        toolbar={boardToolbar(true)}
                        style={{ width: 688, height: 1014 }}
                    >
                        {boardColumns('Create New Card')}
                    </TaskBoard>
                    <TaskBoardPane
                        data-figma-name="Edit Pane"
                        data-figma-instance="Edit Pane"
                        paneHeaderId="taskboard-create-pane-header"
                        header={taskboardPaneHeader('taskboard-create-pane-header')}
                        style={{ width: 304, height: '100%', boxSizing: 'border-box' }}
                    >
                        {taskboardPaneFields('taskboard-create-pane-header')}
                    </TaskBoardPane>
                </Frame>
            </Example>
        </ComponentSet>
    );
}

function standaloneExamples() {
    return (
        <Row name="TaskBoard standalone examples" gap={64} align="start">
            <Example label="Context Menu">
                <Frame name="Context Menu viewport" style={{ position: 'relative', width: 160, height: 98 }}>
                    <Popup
                        data-figma-name="Menu Popup"
                        data-figma-define="Menu Popup"
                        style={{ width: 160, height: 96, boxSizing: 'border-box' }}
                    >
                        <Menu orientation="vertical" contextMenu header={false} size="medium">
                            <MenuItem icon="pencil" text="Edit Card" />
                            <MenuItem icon="trash" text="Delete Card" />
                        </Menu>
                    </Popup>
                </Frame>
            </Example>
            <Example label="Edit Pane">
                <Frame name="Edit Pane viewport" style={{ position: 'relative', width: 324, height: 326 }}>
                    <TaskBoardPane
                        data-figma-name="Edit Pane"
                        data-figma-define="Edit Pane"
                        data-figma-instance="Edit Pane"
                        paneHeaderId="taskboard-pane-header"
                        header={taskboardPaneHeader('taskboard-pane-header')}
                        style={{ width: '100%', height: '100%', boxSizing: 'border-box' }}
                    >
                        {taskboardPaneFields('taskboard-pane-header')}
                    </TaskBoardPane>
                </Frame>
            </Example>
            <Example label="Header">
                <TaskBoardToolbar
                    data-figma-name="Header"
                    data-figma-define="Header"
                    style={{ width: 413, height: 58 }}
                >
                    <Button
                        icon="plus"
                        size="medium"
                        fillMode="solid"
                        themeColor="base"
                        data-figma-instance="Button"
                        data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Theme Color=Base, Content=Icon & Text, State=Normal"
                    >
                        Add Column
                    </Button>
                    <span className="k-spacer" />
                    <Searchbox placeholder="Placeholder" style={{ width: 160 }} aria-label="Search tasks" />
                </TaskBoardToolbar>
            </Example>
        </Row>
    );
}

export default function TaskBoardFigmaPage() {
    return (
        <Page name="TaskBoard page" gap={64}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    gap={64}
                    align="center"
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Frame
                        name="TaskBoard Illustration Placeholder"
                        aria-hidden="true"
                        data-figma-fill="--kendo-color-base"
                        style={{
                            width: 496.923,
                            height: 266,
                            borderRadius: 24,
                            background: 'var(--kendo-color-base)',
                        }}
                    />
                    <Column name="Header text" gap={24} style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}>
                        <h1 data-figma-name="Title">TaskBoard</h1>
                        <Row
                            name="Documentation"
                            gap={8}
                            align="center"
                            data-figma-color="--kendo-color-secondary"
                            style={{
                                width: 'fit-content',
                                height: 28,
                                color: 'var(--kendo-color-secondary)',
                                fontSize: 20,
                                lineHeight: '28px',
                                textTransform: 'uppercase',
                                textDecoration: 'underline',
                            }}
                        >
                            <Frame
                                name="Documentation Icon Frame"
                                aria-hidden="true"
                                style={{
                                    width: 24,
                                    height: 24,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <Icon
                                    icon="hyperlink-open"
                                    size="small"
                                    variant="outline"
                                    data-figma-name="Icon"
                                    data-figma-instance="hyperlink-open"
                                    data-figma-instance-variant="Style=Outline"
                                    data-figma-swap="Instance"
                                    style={{ width: 24, height: 24 }}
                                />
                            </Frame>
                            <span data-figma-name="Label" data-figma-text="Documentation">Documentation</span>
                        </Row>
                        <p data-figma-name="Description">
                            The TaskBoard component provides a user-friendly interface for managing tasks, notes,
                            projects, people, or other types of items.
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
                        background: 'var(--kendo-color-border-alt)',
                        opacity: 0.5,
                    }}
                />
            </Column>

            <LayoutGrid name="TaskBoard component sets" columns={3} gap={64} align="start">
                {columnHeaderVariants()}
                {taskboardCardVariants()}
                {taskboardColumnVariants()}
            </LayoutGrid>

            {standaloneExamples()}
            {taskboardVariants()}
        </Page>
    );
}
