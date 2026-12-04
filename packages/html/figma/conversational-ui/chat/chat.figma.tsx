import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import {
    AiMessageBubbleExamples,
    AttachmentExamples,
    AttachmentPrefixExample,
    ChatBaseExamples,
    ChatContentContext,
    ChatExamples,
    ChatSchematic,
    MessageBubbleExamples,
    MessageContentExamples,
    MessageExamples,
    MessageListExample,
    PinningToolbarExamples,
    QuickReplyExamples,
    ReplyExamples,
    StatusExamples,
    TypingAreaExamples,
} from './chat-examples';

const description = 'The Chat component allows end users to communicate and exchange multimedia with other users or chatbots.';

export default function ChatFigmaPage() {
    return (
        <Page name="Chat page" gap={96}>
            <PageHeader name="Chat header" gap={64}>
                <Frame
                    name="Chat schematic frame"
                    align="center"
                    style={{
                        width: 497,
                        height: 266,
                        boxSizing: 'border-box',
                        padding: 14.615,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                        justifyContent: 'center',
                    }}
                >
                    <ChatSchematic />
                </Frame>
                <Column name="Chat header text" gap={24} style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}>
                    <h1>Chat</h1>
                    <p>{description}</p>
                </Column>
            </PageHeader>

            <ComponentSet name="Message Bubble" layout="column" gap={32}>
                <ChatContentContext>{MessageBubbleExamples()}</ChatContentContext>
            </ComponentSet>

            <ComponentSet name="Message" layout="grid" columns={2} gap={32}>
                <ChatContentContext>{MessageExamples()}</ChatContentContext>
            </ComponentSet>

            <ComponentSet name="AI Message Bubble" layout="row" gap={48}>
                <ChatContentContext>{AiMessageBubbleExamples()}</ChatContentContext>
            </ComponentSet>

            <ComponentSet name="Attachment" layout="column" gap={32}>
                <ChatContentContext>{AttachmentExamples()}</ChatContentContext>
            </ComponentSet>

            <ComponentSet name="Pinning Toolbar" layout="grid" columns={2} gap={32}>
                <ChatContentContext>{PinningToolbarExamples()}</ChatContentContext>
            </ComponentSet>

            <ComponentSet name="Reply" layout="row" gap={32}>
                <ChatContentContext>{ReplyExamples()}</ChatContentContext>
            </ComponentSet>

            <ComponentSet name="Quick Reply and Suggestions" layout="grid" columns={4} gap={24}>
                {QuickReplyExamples()}
            </ComponentSet>

            <ComponentSet name="Typing Area" layout="grid" columns={2} gap={32}>
                <ChatContentContext>{TypingAreaExamples()}</ChatContentContext>
            </ComponentSet>

            <ComponentSet name="Chat" layout="row" gap={48}>
                {ChatExamples()}
            </ComponentSet>

            <LayoutGrid name="Chat standalone examples" columns={2} gap={64} align="start">
                <Example label="Message List">
                    <Frame name="Message List example">{MessageListExample()}</Frame>
                </Example>
                <Example label="Attachments in TextArea Prefix">
                    <Frame name="Attachments in TextArea Prefix example">{AttachmentPrefixExample()}</Frame>
                </Example>
            </LayoutGrid>

            <Frame name="Chat base composition" layout="column" gap={64}>
                <ChatContentContext>
                    <ComponentSet name="Message Content" layout="row" gap={24}>
                        {MessageContentExamples()}
                    </ComponentSet>
                    <ComponentSet name="Status" layout="row" gap={24}>
                        {StatusExamples()}
                    </ComponentSet>
                    <Column name="Chat private base examples" gap={16}>
                        <Row name="Chat private base examples first row" gap={48} align="start">
                            {ChatBaseExamples()}
                        </Row>
                    </Column>
                </ChatContentContext>
            </Frame>
        </Page>
    );
}
