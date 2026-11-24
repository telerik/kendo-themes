import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';
import { DialogCompleteExample, DialogPlaceholderContent, DialogTitlebarExample } from './dialog-examples';
import './dialog.css';

export default function DialogFigmaPage() {
    return (
        <Page name="Dialog page" gap={96}>
            <PageHeader name="Header" gap={64}>
                <Frame
                    name="Illustration placeholder"
                    style={{
                        width: 497,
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
                    <h1>Dialog</h1>
                    <a
                        href="https://www.telerik.com/kendo-react-ui/components/dialog"
                        data-figma-name="Link"
                        data-figma-instance="Link"
                    >
                        DOCUMENTATION
                    </a>
                    <p>
                        Dialogs are versatile UI elements that display information and prompt users to take actions by interacting with a modal window.
                    </p>
                </Column>
            </PageHeader>

            <Row name="Parts and complete examples" gap={128}>
                <Column name="Parts and bases" gap={64}>
                    <ComponentSet name="Dialog Bar">
                        <Example label="Titlebar">
                            <DialogTitlebarExample />
                        </Example>
                    </ComponentSet>

                    <Example label="_Base Placeholder">
                        <DialogPlaceholderContent
                            text="Placeholder Text"
                            standalone
                            style={{ width: 101, height: 24 }}
                        />
                    </Example>
                </Column>

                <ComponentSet name="Dialog">
                    <Example label="Default">
                        <DialogCompleteExample />
                    </Example>
                </ComponentSet>
            </Row>
        </Page>
    );
}
