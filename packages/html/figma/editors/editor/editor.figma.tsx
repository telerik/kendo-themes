import type { ReactElement } from 'react';
import { Button } from '../../../src/button';
import { ButtonGroup } from '../../../src/button-group';
import { ColorPicker } from '../../../src/colorpicker';
import { DropdownList } from '../../../src/dropdownlist';
import { Editor, EditorContent, EditorToolbar } from '../../../src/editor';
import { Icon } from '../../../src/icon';
import { ToolbarItem } from '../../../src/toolbar';
import { Column, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

type GroupPosition = 'First' | 'Middle' | 'Last';
type GroupState = 'Normal' | 'Selected';

type GroupButton = {
    icon: string;
    label: string;
    position: GroupPosition;
    state?: GroupState;
};

function renderGroupButton({ icon, label, position, state = 'Normal' }: GroupButton) {
    return (
        <Button
            key={label}
            aria-label={label}
            className={position === 'First' ? 'k-group-start' : position === 'Last' ? 'k-group-end' : undefined}
            data-figma-name="ButtonGroup Buttons"
            data-figma-instance="ButtonGroup Buttons"
            data-figma-instance-variant={`Size=Medium, Fill Mode=Solid, Position=${position}, Content=Icon, State=${state}`}
            fillMode="solid"
            icon={(
                <Icon
                    className="k-button-icon"
                    data-figma-name="Icon Before"
                    data-figma-bool="Show Icon"
                    data-figma-instance={icon}
                    data-figma-instance-variant="Style=Outline"
                    data-figma-swap="Instance"
                    icon={icon}
                />
            )}
            selected={state === 'Selected'}
            size="medium"
            themeColor="base"
            type="button"
        />
    );
}

function renderButtonGroup(key: string, buttons: GroupButton[]) {
    return (
        <ButtonGroup
            key={key}
            data-figma-name="ButtonGroup"
            data-figma-instance="ButtonGroup"
            data-figma-instance-variant="Size=Medium, Fill Mode=Solid"
            fillMode="solid"
        >
            {buttons.map(renderGroupButton)}
        </ButtonGroup>
    );
}

function renderStandaloneButton(icon: string, label: string) {
    return (
        <Button
            aria-label={label}
            data-figma-name="Button"
            data-figma-instance="Button"
            data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Theme Color=Base, Content=Icon Only, State=Normal"
            fillMode="solid"
            icon={(
                <Icon
                    className="k-button-icon"
                    data-figma-name="Icon Before"
                    data-figma-bool="Show Icon"
                    data-figma-instance={icon}
                    data-figma-instance-variant="Style=Outline"
                    data-figma-swap="Instance"
                    icon={icon}
                />
            )}
            size="medium"
            themeColor="base"
            type="button"
        />
    );
}

function editorToolbarItems(): ReactElement[] {
    return [
        renderButtonGroup('history', [
            { icon: 'undo', label: 'Undo', position: 'First' },
            { icon: 'redo', label: 'Redo', position: 'Last' },
        ]),
        renderButtonGroup('formatting', [
            { icon: 'bold', label: 'Bold', position: 'First', state: 'Selected' },
            { icon: 'italic', label: 'Italic', position: 'Middle' },
            { icon: 'underline', label: 'Underline', position: 'Middle' },
            { icon: 'strikethrough', label: 'Strikethrough', position: 'Last' },
        ]),
        renderButtonGroup('script', [
            { icon: 'subscript', label: 'Subscript', position: 'First' },
            { icon: 'superscript', label: 'Superscript', position: 'Last' },
        ]),
        renderButtonGroup('alignment', [
            { icon: 'align-left', label: 'Align left', position: 'First' },
            { icon: 'align-center', label: 'Align center', position: 'Middle', state: 'Selected' },
            { icon: 'align-right', label: 'Align right', position: 'Middle' },
            { icon: 'align-justify', label: 'Justify', position: 'Last' },
        ]),
        renderButtonGroup('indentation', [
            { icon: 'indent', label: 'Indent', position: 'First' },
            { icon: 'outdent', label: 'Outdent', position: 'Last' },
        ]),
        renderButtonGroup('lists', [
            { icon: 'list-ordered', label: 'Ordered list', position: 'First' },
            { icon: 'list-unordered', label: 'Unordered list', position: 'Last' },
        ]),
        <ToolbarItem key="font-size">
            <DropdownList
                aria-label="Font Size"
                data-figma-name="DropDownList"
                data-figma-instance="DropDownList"
                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, State=Normal"
                fillMode="solid"
                size="medium"
                style={{ width: 174 }}
                value="Font Size"
            />
        </ToolbarItem>,
        <ToolbarItem key="font-name">
            <DropdownList
                aria-label="Font Name"
                data-figma-name="DropDownList"
                data-figma-instance="DropDownList"
                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, State=Normal"
                fillMode="solid"
                size="medium"
                style={{ width: 174 }}
                value="Font Name"
            />
        </ToolbarItem>,
        <ToolbarItem key="paragraph">
            <DropdownList
                aria-label="Paragraph"
                data-figma-name="DropDownList"
                data-figma-instance="DropDownList"
                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, State=Normal"
                fillMode="solid"
                size="medium"
                style={{ width: 174 }}
                value="Paragraph"
            />
        </ToolbarItem>,
        renderButtonGroup('links-and-source', [
            { icon: 'link', label: 'Link', position: 'First' },
            { icon: 'unlink', label: 'Unlink', position: 'Middle' },
            { icon: 'image', label: 'Insert image', position: 'Middle' },
            { icon: 'code', label: 'View source', position: 'Last' },
        ]),
        renderStandaloneButton('table-add', 'Insert table'),
        renderButtonGroup('table-insert', [
            { icon: 'table-row-insert-above', label: 'Insert row above', position: 'First' },
            { icon: 'table-row-insert-below', label: 'Insert row below', position: 'Middle' },
            { icon: 'table-column-insert-left', label: 'Insert column left', position: 'Middle' },
            { icon: 'table-column-insert-right', label: 'Insert column right', position: 'Last' },
        ]),
        renderButtonGroup('table-delete', [
            { icon: 'table-row-delete', label: 'Delete row', position: 'First' },
            { icon: 'table-column-delete', label: 'Delete column', position: 'Middle' },
            { icon: 'table-delete', label: 'Delete table', position: 'Last' },
        ]),
        renderButtonGroup('table-cells', [
            { icon: 'cells-merge', label: 'Merge cells', position: 'First' },
            { icon: 'cell-split-horizontally', label: 'Split cell', position: 'Last' },
        ]),
        <ToolbarItem key="text-color">
            <ColorPicker
                data-figma-name="ColorPicker / Dropdown"
                data-figma-instance="ColorPicker / Dropdown"
                data-figma-instance-variant="Fill Mode=Solid, Type=Text, Mode=Selected, State=Normal"
                fillMode="solid"
                size="medium"
                style={{ width: 70 }}
                type="Text"
                value="var(--kendo-color-secondary)"
                valueIconName="foreground-color"
            />
        </ToolbarItem>,
        <ToolbarItem key="background-color">
            <ColorPicker
                data-figma-name="ColorPicker / Dropdown"
                data-figma-instance="ColorPicker / Dropdown"
                data-figma-instance-variant="Fill Mode=Solid, Type=Background, Mode=Selected, State=Normal"
                fillMode="solid"
                size="medium"
                style={{ width: 70 }}
                type="Background"
                value="var(--kendo-color-secondary)"
                valueIconName="droplet"
            />
        </ToolbarItem>,
        renderStandaloneButton('clear-css', 'Clear formatting'),
    ];
}

export default function EditorFigmaPage() {
    return (
        <Page name="Editor page" padding={128} gap={64}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="Editor schematic placeholder"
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
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1>Editor</h1>
                            <a
                                data-figma-name="Link"
                                data-figma-instance="Link"
                                href="https://www.telerik.com/kendo-react-ui/components/editor/"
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
                            <p>
                                The Editor enables users to create rich textual content through a
                                what-you-see-is-what-you-get (WYSIWYG) interface.
                            </p>
                        </Column>
                    </Row>
                </Column>
            </PageHeader>

            <Frame
                name="Figma Separator"
                data-figma-instance="Figma Separator"
                style={{
                    width: '100%',
                    height: 2,
                    background: 'var(--kendo-color-border-alt)',
                }}
            />

            <Column name="Editor examples" gap={48}>
                <Example label="Editor Toolbar">
                    <EditorToolbar
                        data-figma-component="Editor Toolbar"
                        data-figma-name="Editor Toolbar"
                        style={{ width: 729, height: 152 }}
                    >
                        {editorToolbarItems()}
                    </EditorToolbar>
                </Example>

                <Example label="Editor Text Area">
                    <EditorContent
                        data-figma-component="Editor Text Area"
                        data-figma-name="Editor Text Area"
                        aria-label="Editor text area"
                        style={{ width: 727, height: 142 }}
                    />
                </Example>

                <Example label="Editor">
                    <Editor
                        data-figma-component="Editor"
                        data-figma-name="Editor"
                        style={{ width: 727, height: 293 }}
                        toolbarItems={editorToolbarItems()}
                    >
                        <div className="ProseMirror">
                            <p style={{ margin: '40px 0 0', textAlign: 'center' }}>Content</p>
                        </div>
                    </Editor>
                </Example>
            </Column>
        </Page>
    );
}
