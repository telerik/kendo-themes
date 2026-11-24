import type { JSX, ReactNode } from 'react';
import { Button } from '../../../src/button';
import { CheckboxWithLabelAfter } from '../../../src/checkbox';
import { DropdownList } from '../../../src/dropdownlist';
import { Form, FormField } from '../../../src/form';
import { Icon } from '../../../src/icon';
import { ImageEditor, ImageEditorCanvas, ImageEditorPane, ImageEditorToolbar } from '../../../src/imageeditor';
import { ListContent } from '../../../src/list/list-content';
import { ListItem } from '../../../src/list/list-item.spec';
import { List } from '../../../src/list/list.spec';
import { NumericTextbox } from '../../../src/numerictextbox';
import { SegmentedControl, SegmentedControlButton } from '../../../src/segmented-control';
import { ToolbarSeparator } from '../../../src/toolbar/toolbar-separator';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';
import './imageeditor.css';

const hiddenAttributes = (name: string) => ({
    'data-figma-name': name,
    'data-figma-hidden': '',
    'aria-hidden': true,
});

const HiddenLayer = ({ name, children }: { name: string; children?: ReactNode }) => (
    <span {...hiddenAttributes(name)}>{children}</span>
);

const HiddenBlock = ({ name, children }: { name: string; children?: ReactNode }) => (
    <div {...hiddenAttributes(name)}>{children}</div>
);

const optionalLayer = () => (
    <HiddenLayer name="(Optional)">(Optional)</HiddenLayer>
);

const NativeImageEditorContext = ({ children }: { children: ReactNode }) => (
    <div className="k-imageeditor" data-imageeditor-role="native-context" style={{ display: 'contents' }}>
        {children}
    </div>
);

const inputLabel = (text: string) => (
    <>
        <span data-figma-name="Label" data-figma-text="Label Text">{text}</span>
        {optionalLayer()}
    </>
);

const buttonLabel = (text: string, hidden = false) => (
    <>
        <span
            {...(hidden ? hiddenAttributes('Label') : {})}
            data-figma-name="Label"
            data-figma-text="Text"
        >
            {text}
        </span>
        <HiddenLayer name="Number">
            <span {...hiddenAttributes('Number Text')}>1</span>
        </HiddenLayer>
    </>
);

const dropdownAncestry = () => (
    <HiddenLayer name="_Base DropDownList">
        <HiddenLayer name="Icon Before"><Icon icon="star" /></HiddenLayer>
        <HiddenLayer name="Validation Icon"><Icon icon="warning-circle" /></HiddenLayer>
        <HiddenLayer name="Number"><span {...hiddenAttributes('Number Text')}>1</span></HiddenLayer>
        <HiddenLayer name="Spin Button" />
    </HiddenLayer>
);

type ManualDropdownProps = {
    value: string;
    width?: number;
    opened?: boolean;
    popup?: JSX.Element;
    toolbar?: boolean;
    id?: string;
};

const ManualDropdown = ({
    value,
    width,
    opened = false,
    popup,
    toolbar = false,
    id,
}: ManualDropdownProps) => (
    <div
        data-figma-name="DropDownList"
        data-figma-instance="DropDownList"
        data-imageeditor-role="dropdown-host"
        style={{ position: 'relative', width: width ? `${width}px` : '100%', height: '38px', flex: 'none' }}
    >
        <DropdownList
            id={id}
            className={toolbar ? 'k-toolbar-dropdownlist' : undefined}
            data-figma-instance="DropDownList"
            data-figma-instance-variant="Size=Medium, Fill Mode=Solid, State=Normal"
            value={value}
            size="medium"
            fillMode="solid"
            opened={opened}
            popup={popup}
            aria-label={value}
            style={{ width: '100%', height: '100%' }}
        />
        {dropdownAncestry()}
    </div>
);

const iconButton = (key: string, icon: string, ariaLabel: string, disabled = false) => (
    <Button
        key={key}
        data-figma-name="Button"
        data-figma-instance="Button"
        data-figma-instance-variant={`Size=Medium, Fill Mode=Solid, Theme Color=Base, Content=Icon Only, State=${disabled ? 'Disabled' : 'Normal'}`}
        size="medium"
        fillMode="solid"
        themeColor="base"
        icon={icon}
        aria-label={ariaLabel}
        disabled={disabled}
    >
        {buttonLabel('1', true)}
    </Button>
);

const separator = (key: string) => (
    <span key={key} data-figma-name="Separator" style={{ display: 'contents' }}>
        <ToolbarSeparator />
    </span>
);

const toolbarItems = (toolbar = false) => [
    iconButton('upload', 'upload', 'Upload'),
    iconButton('download', 'download', 'Download'),
    separator('separator-one'),
    iconButton('undo', 'undo', 'Undo', true),
    iconButton('redo', 'redo', 'Redo', true),
    separator('separator-two'),
    iconButton('crop', 'crop', 'Crop'),
    iconButton('resize', 'image-resize', 'Resize'),
    iconButton('zoom-in', 'zoom-in', 'Zoom In'),
    iconButton('zoom-out', 'zoom-out', 'Zoom Out'),
    <ManualDropdown key="zoom-options" value="Zoom Options" width={174} toolbar={toolbar} />,
];

const paneButtons = () => (
    <div
        data-figma-name="Form Buttons"
        data-figma-instance="Form Buttons"
        data-figma-instance-variant="Position=Left"
        data-imageeditor-role="form-buttons"
    >
        <div data-figma-name="Action Buttons Slot" data-imageeditor-role="action-buttons">
            <Button
                data-figma-name="Button"
                data-figma-instance="Button"
                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Theme Color=Primary, Content=Icon & Text, State=Normal"
                size="medium"
                fillMode="solid"
                themeColor="primary"
            >
                {buttonLabel('Confirm')}
            </Button>
            <Button
                data-figma-name="Button"
                data-figma-instance="Button"
                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Theme Color=Base, Content=Icon & Text, State=Normal"
                size="medium"
                fillMode="solid"
                themeColor="base"
            >
                {buttonLabel('Cancel')}
            </Button>
        </div>
    </div>
);

const checkbox = (id: string) => (
    <CheckboxWithLabelAfter
        id={id}
        size="medium"
        checked
        data-figma-name="Checkbox"
        data-figma-instance="Checkbox"
        data-figma-instance-variant="Size=Medium, Mode=Selected, Label Position=After, State=Normal"
    >
        <>
            <span data-figma-name="Label" data-figma-text="Label Text">Lock Aspect Ratio</span>
            {optionalLayer()}
        </>
    </CheckboxWithLabelAfter>
);

const numeric = (id: string, value: string, label: string) => (
    <NumericTextbox
        id={id}
        data-figma-name="NumericTextBox"
        data-figma-instance="NumericTextBox"
        data-figma-instance-variant="Size=Medium, Fill Mode=Solid, State=Normal"
        aria-label={label}
        size="medium"
        fillMode="solid"
        value={value}
        showClearButton={false}
        showSpinButton
        style={{ width: '100%' }}
    />
);

const cropForm = (scope: string) => (
    <>
        <FormField
            data-figma-name="Form Element / Vertical"
            label={inputLabel('Aspect Ratio')}
            editor={<ManualDropdown value="Original Ratio" id={`${scope}-aspect-ratio`} />}
        />
        <FormField
            data-figma-name="Form Element / Vertical"
            label={inputLabel('Orientation')}
            editor={
                <SegmentedControl
                    data-figma-name="SegmentedControl"
                    data-figma-instance="SegmentedControl"
                    data-figma-instance-variant="SegmentedControl=Medium"
                    size="medium"
                    style={{ width: '100%' }}
                >
                    <SegmentedControlButton
                        data-figma-name="Segment"
                        data-figma-instance="Segment"
                        data-figma-instance-variant="Size=Medium, Content=Icon & Text, State=Selected"
                        selected
                    >
                        Portrait
                    </SegmentedControlButton>
                    <SegmentedControlButton
                        data-figma-name="Segment"
                        data-figma-instance="Segment"
                        data-figma-instance-variant="Size=Medium, Content=Icon & Text, State=Normal"
                    >
                        Landscape
                    </SegmentedControlButton>
                </SegmentedControl>
            }
        />
        <FormField
            data-figma-name="Numeric"
            data-imageeditor-role="crop-numeric-group"
            editor={
                <div data-imageeditor-role="crop-numeric-grid">
                    <FormField
                        data-figma-name="Form Element / Vertical"
                        label={inputLabel('Width')}
                        editor={numeric(`${scope}-crop-width`, '100', 'Width')}
                    />
                    <FormField
                        data-figma-name="Form Element / Vertical"
                        label={inputLabel('Height')}
                        editor={numeric(`${scope}-crop-height`, '100', 'Height')}
                    />
                </div>
            }
        />
        <FormField
            data-figma-name="Checkbox"
            data-imageeditor-role="checkbox-field"
            editor={checkbox(`${scope}-crop-lock`)}
        />
    </>
);

const resizeNumericField = (scope: string, label: string) => (
    <FormField
        data-figma-name="Numeric"
        data-imageeditor-role="resize-numeric"
        label={inputLabel(label)}
        editor={
            <div data-imageeditor-role="resize-editor">
                {numeric(`${scope}-resize-${label.toLowerCase()}`, '100', label)}
                <ManualDropdown value="Pixels" id={`${scope}-resize-${label.toLowerCase()}-unit`} />
            </div>
        }
    />
);

const resizeForm = (scope: string) => (
    <>
        {resizeNumericField(scope, 'Width')}
        {resizeNumericField(scope, 'Height')}
        <FormField
            data-figma-name="Checkbox"
            data-imageeditor-role="checkbox-field"
            editor={checkbox(`${scope}-resize-lock`)}
        />
    </>
);

const paneContent = (action: 'Crop' | 'Resize', scope: string) => (
    <div
        data-figma-name="Form"
        data-imageeditor-role="form-viewport"
        style={{ boxSizing: 'border-box', paddingTop: '14px', marginTop: '-8px' }}
    >
        <Form tag="div" formButtons={paneButtons()}>
            {action === 'Crop' ? cropForm(scope) : resizeForm(scope)}
        </Form>
    </div>
);

const canvasPlaceholder = () => (
    <div
        data-figma-name="Image"
        style={{
            position: 'absolute',
            left: '87px',
            top: '121px',
            width: '818px',
            height: '614px',
            overflow: 'hidden',
            background: 'var(--kendo-color-base-subtle)',
        }}
    >
        <ImageEditorCanvas
            data-figma-name="Canvas"
            width={818}
            height={614}
            style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                background: 'var(--kendo-color-base-subtle)',
            }}
        />
        <div
            data-figma-name="image"
            aria-hidden="true"
            style={{
                position: 'absolute',
                left: '345px',
                top: '243px',
                display: 'grid',
                placeItems: 'center',
                width: '128px',
                height: '128px',
                color: 'var(--kendo-color-subtle)',
            }}
        >
            <Icon icon="image" style={{ width: '96px', height: '80px', fontSize: '96px' }} />
        </div>
    </div>
);

const pane = (action: 'Crop' | 'Resize', scope: string, standalone = false) => (
    <div
        className={standalone ? 'k-imageeditor-action-pane' : undefined}
        data-figma-name="ImageEditor Pane"
        data-imageeditor-role="pane-root"
        {...(standalone
            ? {
                'data-figma-component': 'ImageEditor Pane',
                'data-figma-variant': `Action=${action}`,
            }
            : {
                'data-figma-instance': 'ImageEditor Pane',
                'data-figma-instance-variant': `Action=${action}`,
            })}
        style={standalone
            ? { width: '241px', height: action === 'Crop' ? '464px' : '309px', flex: 'none', boxSizing: 'border-box' }
            : { width: '100%', height: '100%', flex: '1 1 auto' }}
    >
        <div data-imageeditor-role="pane-header">
            <div
                data-figma-name="Form Legend"
                data-figma-instance="Form Legend"
                data-imageeditor-role="form-legend"
            >
                <span data-figma-name="Form Legend" data-imageeditor-role="form-title">{action} Image</span>
                <span data-figma-name="Form Separator" data-imageeditor-role="form-separator" />
            </div>
        </div>
        <ImageEditorPane
            title={`${action} Image`}
            style={{ width: '100%', height: '100%', flex: '1 1 auto' }}
        >
            {paneContent(action, scope)}
        </ImageEditorPane>
    </div>
);

const toolbar = (standalone = false) => (
    <ImageEditorToolbar
        data-figma-name="Image Editor Toolbar"
        style={{
            width: standalone ? '580px' : '1080px',
            height: standalone ? '60px' : '59px',
            boxSizing: 'border-box',
        }}
        toolbarItems={toolbarItems(true)}
    />
);

const imageEditor = (action: 'Crop' | 'Resize') => (
    <ImageEditor
        data-figma-name="ImageEditor"
        data-figma-component="ImageEditor"
        data-figma-variant={`Action=${action}`}
        activeTool={action}
        contentHeight="855px"
        toolbarItems={toolbarItems(true)}
        actionPane={pane(action, `main-${action.toLowerCase()}`)}
        style={{
            width: '1080px',
            height: '916px',
            display: 'flex',
            flexDirection: 'column',
            padding: 0,
            margin: 0,
            overflow: 'hidden',
            borderRadius: '16px',
            boxSizing: 'border-box',
        }}
    >
        {canvasPlaceholder()}
    </ImageEditor>
);

const zoomOption = (label: string, id: string) => (
    <ListItem
        key={id}
        data-figma-name="List Item"
        data-figma-instance="List Item"
        data-figma-instance-variant="Size=Medium, State=Normal"
    >
        <span data-figma-name="List Item">{label}</span>
        <HiddenLayer name="Icon Before"><Icon icon="star" /></HiddenLayer>
        <HiddenBlock name="CheckBox">
            <CheckboxWithLabelAfter id={`${id}-checkbox`} size="medium">
                <>
                    <span data-figma-name="Label">Label</span>
                    {optionalLayer()}
                </>
            </CheckboxWithLabelAfter>
        </HiddenBlock>
        <HiddenLayer name="Description">
            <span data-figma-name="Description">Description</span>
        </HiddenLayer>
        <HiddenLayer name="Item Actions">
            <span data-figma-name="⌘C">⌘C</span>
        </HiddenLayer>
    </ListItem>
);

const zoomPopup = (
    <List size="medium" style={{ width: '192px' }}>
        <ListContent aria-label="Zoom options">
            {zoomOption('Show Actual Size', 'actual-size')}
            {zoomOption('Fit To Screen', 'fit-to-screen')}
        </ListContent>
    </List>
);

export default function ImageEditorPage() {
    return (
        <Page name="ImageEditor page" gap={96}>
            <PageHeader name="Header" gap={64}>
                <Column name="Header text" gap={24}>
                    <h1>ImageEditor</h1>
                    <HiddenLayer name="Documentation">Documentation</HiddenLayer>
                    <HiddenLayer name="Description">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.
                    </HiddenLayer>
                </Column>
            </PageHeader>

            <Row name="Parts and pane examples" gap={64} align="start">
                <Column name="Standalone parts" gap={48}>
                    <Example label="Image Editor Toolbar">
                        <NativeImageEditorContext>{toolbar(true)}</NativeImageEditorContext>
                    </Example>
                    <Example label="Canvas Container">
                        <Frame
                            style={{
                                position: 'relative',
                                width: '992px',
                                height: '855px',
                                overflow: 'hidden',
                                background: 'var(--kendo-color-surface)',
                            }}
                        >
                            {canvasPlaceholder()}
                        </Frame>
                    </Example>
                    <Example label="Zoom Options">
                        <Frame style={{ position: 'relative', width: '192px', height: '38px' }}>
                            <ManualDropdown value="Zoom Options" opened popup={zoomPopup} />
                        </Frame>
                    </Example>
                </Column>

                <ComponentSet name="ImageEditor Pane" layout="grid" columns={2} gap={32}>
                    {(['Crop', 'Resize'] as const).map((action) => (
                        <Example key={action} label={`ImageEditor Pane / ${action}`}>
                            <NativeImageEditorContext>
                                {pane(action, `standalone-${action.toLowerCase()}`, true)}
                            </NativeImageEditorContext>
                        </Example>
                    ))}
                </ComponentSet>
            </Row>

            <ComponentSet name="ImageEditor" layout="grid" columns={2} gap={64}>
                {(['Crop', 'Resize'] as const).map((action) => (
                    <Example key={action} label={`ImageEditor / ${action}`}>
                        {imageEditor(action)}
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
