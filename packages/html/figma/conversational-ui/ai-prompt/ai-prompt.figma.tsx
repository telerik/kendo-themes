import { Column, ComponentSet, Example, Frame, Page, PageHeader } from '../../shared/layout';
import { AskAiExample, MoreActionsExample, OutputExample } from './ai-prompt-examples';

const description = 'The AIPrompt component lets users interact with an AI service by writing prompts and executing predefined commands.';

export default function AiPromptLayout() {
    return (
        <Page name="AIPrompt page" gap={96}>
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
                    <h1>AIPrompt</h1>
                    <p>{description}</p>
                </Column>
            </PageHeader>

            <ComponentSet name="AIPrompt" layout="row" gap={60}>
                <Example label="Ask AI View">
                    <Frame name="Ask AI view" style={{ width: 400 }}>
                        <AskAiExample />
                    </Frame>
                </Example>
                <Example label="Output View">
                    <Frame name="Output view" style={{ width: 400 }}>
                        <OutputExample />
                    </Frame>
                </Example>
                <Example label="More Actions View">
                    <Frame name="More Actions view" style={{ width: 400 }}>
                        <MoreActionsExample />
                    </Frame>
                </Example>
            </ComponentSet>
        </Page>
    );
}
