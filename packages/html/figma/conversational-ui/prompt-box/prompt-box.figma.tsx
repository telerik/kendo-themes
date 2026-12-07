import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader } from '../../shared/layout';
import { PromptBoxExample } from './prompt-box-examples';

const description = 'The PromptBox component captures, displays, and submits user prompts or messages.';

export default function PromptBoxFigmaPage() {
    return (
        <Page name="PromptBox page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader name="Figma Header" gap={64} style={{ paddingBottom: 0, borderBottom: 0 }}>
                    <Column
                        name="_Base Figma Header"
                        data-figma-instance="_Base Figma Header"
                        gap={24}
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">PromptBox</h1>
                        <a
                            data-figma-name="Link"
                            data-figma-instance="Link"
                            href="https://www.telerik.com/kendo-react-ui/components/conversational-ui/promptbox/"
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
                        <p data-figma-name="Description">{description}</p>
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

            <ComponentSet name="PromptBox" layout="column" gap={32} padding={24}>
                <Example label="Single Line" gap={16}>
                    <LayoutGrid name="Single Line variants" columns={2} gap={48} align="start">
                        <Example label="Default">
                            <PromptBoxExample
                                lineMode="single"
                                variant="Line Mode=Single Line, Attachments=false, State=N/A"
                            />
                        </Example>
                        <Example label="Attachments Included">
                            <PromptBoxExample
                                lineMode="single"
                                attachments
                                variant="Line Mode=Single Line, Attachments=true, State=N/A"
                            />
                        </Example>
                    </LayoutGrid>
                </Example>

                <Example label="Auto (Collapsed)" gap={16}>
                    <LayoutGrid name="Auto Collapsed variants" columns={2} gap={48} align="start">
                        <Example label="Default">
                            <PromptBoxExample
                                lineMode="auto"
                                variant="Line Mode=Auto, Attachments=false, State=Collapsed"
                            />
                        </Example>
                        <Example label="Attachments Included">
                            <PromptBoxExample
                                lineMode="auto"
                                attachments
                                variant="Line Mode=Auto, Attachments=true, State=Collapsed"
                            />
                        </Example>
                    </LayoutGrid>
                </Example>

                <Example label="Auto (Expanded)" gap={16}>
                    <LayoutGrid name="Auto Expanded variants" columns={2} gap={48} align="start">
                        <Example label="Default">
                            <PromptBoxExample
                                lineMode="auto"
                                expanded
                                variant="Line Mode=Auto, Attachments=false, State=Expanded"
                            />
                        </Example>
                        <Example label="Attachments Included">
                            <PromptBoxExample
                                lineMode="auto"
                                expanded
                                attachments
                                variant="Line Mode=Auto, Attachments=true, State=Expanded"
                            />
                        </Example>
                    </LayoutGrid>
                </Example>

                <Example label="Multi Line" gap={16}>
                    <LayoutGrid name="Multi Line variants" columns={2} gap={48} align="start">
                        <Example label="Default">
                            <PromptBoxExample
                                lineMode="multi"
                                variant="Line Mode=Multi Line, Attachments=false, State=N/A"
                            />
                        </Example>
                        <Example label="Attachments Included">
                            <PromptBoxExample
                                lineMode="multi"
                                attachments
                                variant="Line Mode=Multi Line, Attachments=true, State=N/A"
                            />
                        </Example>
                    </LayoutGrid>
                </Example>
            </ComponentSet>
        </Page>
    );
}
