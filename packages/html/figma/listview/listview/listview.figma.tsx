import { Icon } from '../../../src/icon';
import { ListView } from '../../../src/listview';
import { Column, Example, Frame, Page, PageHeader } from '../../shared/layout';

const documentationUrl = 'https://www.telerik.com/kendo-react-ui/components/listview/';

function ListViewSchematic() {
    return (
        <Frame
            name="components-listview-schematic"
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
    );
}

function DocumentationLink() {
    return (
        <a
            data-figma-name="Link"
            data-figma-instance="Link"
            href={documentationUrl}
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
    );
}

export default function ListViewFigmaPage() {
    return (
        <Page name="ListView page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    data-figma-instance="Figma Header"
                    gap={64}
                    align="center"
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <ListViewSchematic />
                    <Column
                        name="_Base Figma Header"
                        data-figma-instance="_Base Figma Header"
                        gap={24}
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">ListView</h1>
                        <DocumentationLink />
                        <p data-figma-name="Description">
                            ListView components allow you to display a set of data items in different layouts.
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

            <Column name="ListView examples" gap={48} align="start">
                <Example label="ListView Header">
                    <ListView
                        header
                        bordered
                        style={{ width: 640 }}
                        data-figma-component="ListView Header"
                        data-figma-component-part=".k-listview-header"
                    />
                </Example>
                <Example label="ListView Footer">
                    <ListView
                        footer
                        bordered
                        style={{ width: 640 }}
                        data-figma-component="ListView Footer"
                        data-figma-component-part=".k-listview-footer"
                    />
                </Example>
                <Example label="ListView Content">
                    <ListView
                        bordered
                        style={{ width: 640, height: 360 }}
                        data-figma-component="ListView Content"
                        data-figma-component-part=".k-listview-content"
                    />
                </Example>
                <Example label="ListView">
                    <ListView
                        header
                        footer
                        bordered
                        style={{ width: 640, height: 432 }}
                        data-figma-component="ListView"
                    />
                </Example>
            </Column>
        </Page>
    );
}
