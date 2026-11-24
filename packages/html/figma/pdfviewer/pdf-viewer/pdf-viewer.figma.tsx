import { Button } from '../../../src/button';
import { ButtonGroup } from '../../../src/button-group';
import { Combobox } from '../../../src/combobox';
import { FloatingToolbar } from '../../../src/floating-toolbar/floating-toolbar.spec';
import { Icon } from '../../../src/icon';
import { List, ListContent, ListItem } from '../../../src/list';
import { PagerInput } from '../../../src/pager';
import { PDFViewer, PDFViewerPage } from '../../../src/pdf-viewer';
import { Textbox } from '../../../src/textbox/textbox.spec';
import { Toolbar } from '../../../src/toolbar';
import { Column, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';
import './pdf-viewer.css';

const zoomOptions = [
    'Automatic WIdth',
    'Actual Width',
    'Fit to Width',
    'Fit to Page',
    '50%',
    '100%',
    '150%',
    '200%',
    '300%',
    '400%',
];

function zoomPopup(id: string) {
    return (
        <List style={{ width: 158 }}>
            <ListContent listboxId={`${id}-listbox`} aria-label="Zoom level options">
                {zoomOptions.map((text, index) => (
                    <ListItem
                        key={text}
                        id={`${id}-option-${index + 1}`}
                        text={text}
                        selected={index === 0}
                    />
                ))}
            </ListContent>
        </List>
    );
}

function zoomControl(id: string, opened = false) {
    return (
        <Combobox
            id={id}
            value="Automatic Width"
            style={{ width: 174 }}
            aria-label="Zoom level"
            {...(opened ? { opened: true, focus: true, popup: zoomPopup(id) } : {})}
        />
    );
}

function pdfViewerToolbar(zoomId: string) {
    return (
        <Toolbar resizable>
            <PagerInput
                currentPage={1}
                maxPages={1}
                pageSizes={false}
                refresh={false}
                info={false}
            />
            <span className="k-spacer"></span>
            <ButtonGroup fillMode="flat">
                <Button fillMode="flat" className="k-group-start" icon="zoom-out" />
                <Button fillMode="flat" className="k-group-end" icon="zoom-in" />
            </ButtonGroup>
            {zoomControl(zoomId)}
            <ButtonGroup fillMode="flat">
                <Button fillMode="flat" className="k-group-start" icon="pointer" />
                <Button fillMode="flat" className="k-group-end" icon="hand" />
            </ButtonGroup>
            <span className="k-spacer"></span>
            <Button fillMode="flat" icon="search" />
            <Button fillMode="flat" icon="folder-open" />
            <Button fillMode="flat" icon="download" />
            <Button fillMode="flat" icon="print" />
        </Toolbar>
    );
}

function SearchDialog() {
    return (
        <FloatingToolbar
            data-figma-component="Search Dialog"
            data-figma-name="Search Dialog"
            fillMode="flat"
            style={{ minWidth: 351 }}
            draggable
            dragHandleAriaLabel="Drag handle"
        >
            <Textbox
                id="pdf-viewer-search"
                aria-label="Search"
                fillMode="flat"
                style={{ width: 90 }}
                suffix={
                    <Button
                        aria-label="Match case"
                        className="k-match-case-button"
                        fillMode="flat"
                        icon="convert-lowercase"
                    />
                }
            />
            <div className="k-search-matches">
                <span>0</span> Of <span>0</span>
            </div>
            <Button aria-label="Previous match" fillMode="flat" icon="arrow-up" />
            <Button aria-label="Next match" fillMode="flat" icon="arrow-down" />
            <Button aria-label="Close search panel" fillMode="flat" icon="x" />
        </FloatingToolbar>
    );
}

export default function PdfViewerFigmaPage() {
    return (
        <Page name="PDF Viewer page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    gap={64}
                    align="center"
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Frame
                        name="components-pdfviewer-schematic"
                        aria-hidden="true"
                        data-figma-fill="--kendo-color-base"
                        style={{
                            width: 496.923,
                            height: 266,
                            boxSizing: 'border-box',
                            borderRadius: 24,
                            background: 'var(--kendo-color-base)',
                        }}
                    />
                    <Column
                        name="_Base Figma Header"
                        data-figma-instance="_Base Figma Header"
                        gap={24}
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">PDFViewer</h1>
                        <Row
                            name="Link"
                            data-figma-instance="Link"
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
                                size="small"
                                data-figma-name="hyperlink-open"
                                data-figma-instance="hyperlink-open"
                                data-figma-instance-variant="Style=Outline"
                                data-figma-swap="Instance"
                                aria-hidden="true"
                                style={{ width: 24, height: 24 }}
                            />
                            <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                                DOCUMENTATION
                            </span>
                        </Row>
                        <p data-figma-name="Description">
                            The PDFViewer component enables users to read and interact with PDF documents directly in the
                            browser.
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

            <Column name="PDF Viewer examples" gap={48}>
                <Row name="Toolbar and search examples" gap={64} align="start">
                    <Example label="Toolbar">
                        <Frame
                            name="PDF Viewer Toolbar"
                            data-figma-component="PDF Viewer Toolbar"
                            style={{ display: 'inline-block', position: 'relative', overflow: 'visible' }}
                        >
                            <PDFViewer
                                data-figma-component-part=".k-toolbar"
                                style={{ minWidth: 928 }}
                                toolbar={pdfViewerToolbar('pdf-viewer-toolbar-zoom')}
                            />
                        </Frame>
                    </Example>
                    <Example label="Search Dialog">
                        <Frame
                            style={{
                                position: 'relative',
                                overflow: 'visible',
                            }}
                        >
                            <SearchDialog />
                        </Frame>
                    </Example>
                </Row>
                <Example label="Combobox - Context Menu">
                    <Frame
                        name="Combobox - Context Menu"
                        data-figma-component="Combobox - Context Menu"
                        gap={0}
                        style={{
                            position: 'relative',
                            overflow: 'visible',
                        }}
                    >
                        {zoomControl('pdf-viewer-context-zoom', true)}
                    </Frame>
                </Example>
                <Example label="PDF Viewer">
                    <PDFViewer
                        data-figma-component="PDF Viewer"
                        data-figma-name="PDF Viewer"
                        style={{ width: 1062, height: 1211 }}
                        toolbar={pdfViewerToolbar('pdf-viewer-main-zoom')}
                    >
                        <PDFViewerPage width="762px" height="1090px" />
                    </PDFViewer>
                </Example>
            </Column>
        </Page>
    );
}
