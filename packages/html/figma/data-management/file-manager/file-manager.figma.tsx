import { FileManagerBreadcrumb } from '../../../src/filemanager';
import { Icon } from '../../../src/icon';
import {
    BreadcrumbPath,
    FileDetailsVariant,
    FileManagerBreadcrumbView,
    FileManagerGridCellsExample,
    FileManagerListItemVariant,
    FileManagerToolbarView,
    FileManagerView,
    MenuPopupExample,
    RenameDeleteMenuItems,
    SortMenuItems,
    SubfolderBreadcrumbPath,
    type FileManagerListItemState,
} from './file-manager-examples';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const listItemStates: FileManagerListItemState[] = [ 'Normal', 'Selected', 'Focus' ];

export default function FileManagerFigmaPage() {
    return (
        <Page name="FileManager page" gap={96}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="Header illustration placeholder"
                            aria-hidden="true"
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
                            <h1>FileManager</h1>
                            <a href="https://www.telerik.com/kendo-react-ui/components/filemanager/">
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
                            <p>The FileManager component provides a structured and user-friendly way to organize, access, and manage files and folders.</p>
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        data-figma-instance="Figma Separator"
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                        }}
                    />
                </Column>
            </PageHeader>

            <ComponentSet name="FileManager - List View Item" layout="row" gap={40}>
                {listItemStates.map(state => (
                    <Example key={state} label={state}>
                        <FileManagerListItemVariant state={state} />
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet name="File Details" layout="row" gap={40}>
                <Example label="On">
                    <FileDetailsVariant selected />
                </Example>
                <Example label="Off">
                    <FileDetailsVariant selected={false} />
                </Example>
            </ComponentSet>

            <ComponentSet name="FileManager - Preview" layout="row" gap={40}>
                <Example label="List View">
                    <FileManagerView view="List" />
                </Example>
                <Example label="Grid View">
                    <FileManagerView view="Grid" />
                </Example>
            </ComponentSet>

            <LayoutGrid name="FileManager standalone examples" columns={2} gap={64}>
                <Column name="Toolbar examples" gap={24}>
                    <Example label="Toolbar">
                        <Example label="Switch On">
                            <FileManagerToolbarView />
                        </Example>
                    </Example>
                    <Example label="Switch Off">
                        <FileManagerToolbarView checked={false} />
                    </Example>
                </Column>
                <Column name="Breadcrumb examples" gap={24}>
                    <Example label="Breadcrumb Panel">
                        <FileManagerBreadcrumb
                            data-figma-component="Breadcrumb Panel"
                            style={{ width: 594 }}
                        >
                            <BreadcrumbPath />
                        </FileManagerBreadcrumb>
                    </Example>
                    <Example label="Home">
                        <FileManagerBreadcrumbView />
                    </Example>
                    <Example label="Home / Folder / Sub-Folder">
                        <FileManagerBreadcrumbView>
                            <SubfolderBreadcrumbPath />
                        </FileManagerBreadcrumbView>
                    </Example>
                </Column>
            </LayoutGrid>

            <LayoutGrid name="FileManager parts and menus" columns={3} gap={64}>
                <Example label="Grid Cells">
                    <FileManagerGridCellsExample />
                </Example>
                <Example label="Sort Menu">
                    <MenuPopupExample width={216} height={256}>
                        {SortMenuItems()}
                    </MenuPopupExample>
                </Example>
                <Example label="Rename / Delete Menu">
                    <Example label="Context Menu">
                        <MenuPopupExample width={120} height={128}>
                            {RenameDeleteMenuItems()}
                        </MenuPopupExample>
                    </Example>
                </Example>
            </LayoutGrid>
        </Page>
    );
}
