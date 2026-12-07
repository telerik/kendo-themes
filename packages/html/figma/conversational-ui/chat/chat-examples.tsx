import type { CSSProperties, JSX, ReactNode } from 'react';
import { Avatar } from '../../../src/avatar';
import { Button, IconButton } from '../../../src/button';
import { Chat, ChatBubble, ChatHeader, ChatMessage, ChatMessageGroup, ChatMessageReference, ChatTimestamp } from '../../../src/chat';
import { FileBox, FileBoxWrapper } from '../../../src/file-box';
import { Icon } from '../../../src/icon';
import { MenuList, MenuListItem } from '../../../src/menu';
import { Popup } from '../../../src/popup';
import { PromptBox } from '../../../src/prompt-box';
import { Suggestion, SuggestionGroup } from '../../../src/suggestion';
import { Textbox } from '../../../src/textbox';
import { Toolbar } from '../../../src/toolbar';
import { Frame } from '../../shared/layout';
import './chat.css';

const avatar = '/packages/html/assets/avatar.jpg';

type VariantProps = {
    component: string;
    variant: string;
    children: ReactNode;
    style?: CSSProperties;
};

function Variant({ component, variant, children, style }: VariantProps) {
    return (
        <Frame
            name={`${component} / ${variant}`}
            gap={0}
            data-figma-component={component}
            data-figma-variant={variant}
            style={style}
        >
            {children}
        </Frame>
    );
}

function SuggestionContext({ children }: { children: JSX.Element }) {
    return (
        <Chat
            data-figma-suggestion-context=""
            empty
            suggestedActions={children}
            style={{ display: 'contents' }}
        />
    );
}

export function ChatContentContext({ children }: { children: ReactNode }) {
    return (
        <Chat
            data-figma-chat-content-context=""
            style={{ display: 'contents' }}
        >
            {children}
        </Chat>
    );
}

function Reference({ role, text, pinned = false }: { role: 'sender' | 'receiver'; text: string; pinned?: boolean }) {
    return <ChatMessageReference type={role} content={text} closeable pinned={pinned} />;
}

type BubbleRole = 'Sender' | 'Receiver';
type BubbleContent = 'Text Only' | 'Attachment' | 'Reply';
type BubbleState = 'Normal' | 'Hover' | 'Focus' | 'Active';

function nativeRole(role: BubbleRole): 'sender' | 'receiver' {
    return role === 'Sender' ? 'sender' : 'receiver';
}

function MessageBubbleVariant({ role, content, state }: {
    role: BubbleRole;
    content: BubbleContent;
    state: BubbleState;
}) {
    const variant = `Role=${role}, Content=${content}, State=${state}`;
    const stateProps = {
        ...(state === 'Hover' ? { hover: true } : {}),
        ...(state === 'Focus' ? { focus: true } : {}),
        ...(state === 'Active' ? { active: true } : {}),
    };
    const text = role === 'Receiver' && content === 'Attachment' && state !== 'Normal'
        ? 'Message Text Wwith Attachment'
        : content === 'Text Only' ? 'Message Text' : `Message Text With ${content}`;
    const replyText = role === 'Receiver' && state !== 'Normal'
        ? 'Quick Reply Of Sender’s Message'
        : 'Quick Reply Of Receiver’s Message';
    const replyRole = role === 'Sender' || state === 'Normal' ? 'receiver' : 'sender';

    return (
        <Variant component="Message Bubble" variant={variant}>
            <div style={{ width: 400 }} data-figma-component-part=".k-chat-bubble">
                <ChatMessageGroup type={nativeRole(role)} author={null} avatar={null}>
                    <ChatBubble
                        {...stateProps}
                        content={(
                            <>
                                <span className="k-chat-bubble-text">{text}</span>
                                {content === 'Reply' && (
                                    <Reference role={replyRole} text={replyText} />
                                )}
                            </>
                        )}
                        files={content === 'Attachment' ? (
                            <FileBoxWrapper layout="horizontal">
                                <FileBox icon="file-pdf" name="Portfolio.pdf" size="2 MB" />
                            </FileBoxWrapper>
                        ) : undefined}
                    />
                </ChatMessageGroup>
            </div>
        </Variant>
    );
}

export function MessageBubbleExamples() {
    const states: BubbleState[] = [ 'Normal', 'Hover', 'Focus', 'Active' ];
    const roles: BubbleRole[] = [ 'Sender', 'Receiver' ];
    const contents: BubbleContent[] = [ 'Text Only', 'Attachment', 'Reply' ];

    return (
        <>
            {states.map(state => (
                <Frame key={state} name={`${state} message bubbles`} layout="row" gap={24} align="start">
                    {roles.flatMap(role => contents.map(content => (
                        <MessageBubbleVariant
                            key={`${role}-${content}-${state}`}
                            role={role}
                            content={content}
                            state={state}
                        />
                    )))}
                </Frame>
            ))}
        </>
    );
}

type MessageVariant = { role: BubbleRole; state: 'Normal' | 'Selected'; failed: boolean };

export function MessageExamples() {
    const variants: MessageVariant[] = [
        { role: 'Receiver', state: 'Normal', failed: false },
        { role: 'Sender', state: 'Normal', failed: false },
        { role: 'Receiver', state: 'Selected', failed: false },
        { role: 'Sender', state: 'Selected', failed: false },
        { role: 'Sender', state: 'Normal', failed: true },
        { role: 'Sender', state: 'Selected', failed: true },
    ];

    return variants.map(({ role, state, failed }) => {
        const variant = `Role=${role}, State=${state}, Failed=${failed}`;
        const selected = state === 'Selected';
        const showSeenStatus = selected && !failed;

        return (
            <Variant key={variant} component="Message" variant={variant}>
                <ChatMessageGroup
                    type={nativeRole(role)}
                    author="Author"
                    avatar={avatar}
                    style={{ width: role === 'Sender' ? 267 : 211 }}
                >
                    <ChatMessage
                        text="Message Text"
                        selected={selected}
                        failed={failed}
                        time={selected ? '6/9/2025 3:42 AM' : null}
                        status={showSeenStatus ? 'Seen' : null}
                        statusIcon={showSeenStatus ? 'check' : undefined}
                    />
                </ChatMessageGroup>
            </Variant>
        );
    });
}

function FileCard({ name, icon, size, status, deleted, showButton = true, style }: {
    name: string;
    icon: string;
    size: string | null;
    status?: string;
    deleted?: boolean;
    showButton?: boolean;
    style?: CSSProperties;
}) {
    return (
        <FileBox
            name={name}
            icon={icon}
            size={size}
            status={status}
            deleted={deleted}
            showButton={showButton}
            style={style}
        />
    );
}

function DeletedFile({ bulk, role }: { bulk: boolean; role: BubbleRole }) {
    return (
        <FileCard
            name={bulk ? 'Files Deleted' : 'File Deleted'}
            icon={bulk ? 'files-error' : 'file-error'}
            size={null}
            status={role === 'Sender' ? 'You Deleted This File.' : 'File Deleted By Sender.'}
            deleted
        />
    );
}

function DownloadAll() {
    return <Button icon="download" fillMode="flat" size="small">Download All</Button>;
}

type AttachmentLayout = 'Vertical' | 'Horizontal' | 'Wrap';
type AttachmentAvailability = 'true' | 'false' | 'partial';
type AttachmentVariant = {
    role: BubbleRole;
    bulk: boolean;
    availability: AttachmentAvailability;
    layout: AttachmentLayout;
};

const attachmentVariants: AttachmentVariant[] = [
    { role: 'Sender', bulk: false, availability: 'true', layout: 'Vertical' },
    { role: 'Sender', bulk: false, availability: 'false', layout: 'Vertical' },
    { role: 'Sender', bulk: true, availability: 'false', layout: 'Vertical' },
    { role: 'Sender', bulk: true, availability: 'true', layout: 'Vertical' },
    { role: 'Sender', bulk: true, availability: 'partial', layout: 'Vertical' },
    { role: 'Sender', bulk: true, availability: 'true', layout: 'Horizontal' },
    { role: 'Sender', bulk: true, availability: 'true', layout: 'Wrap' },
    { role: 'Receiver', bulk: false, availability: 'true', layout: 'Vertical' },
    { role: 'Receiver', bulk: false, availability: 'false', layout: 'Vertical' },
    { role: 'Receiver', bulk: true, availability: 'false', layout: 'Vertical' },
    { role: 'Receiver', bulk: true, availability: 'true', layout: 'Vertical' },
    { role: 'Receiver', bulk: true, availability: 'partial', layout: 'Vertical' },
    { role: 'Receiver', bulk: true, availability: 'true', layout: 'Horizontal' },
    { role: 'Receiver', bulk: true, availability: 'true', layout: 'Wrap' },
];

const fullAttachments = [
    { name: 'CV.pdf', icon: 'file-pdf', size: '2 MB' },
    { name: 'Self_Presentation.mp4', icon: 'file-video', size: '2 MB' },
    { name: 'Cover_Letter.docs', icon: 'file-word', size: '2 MB' },
    { name: 'Application_Photo.jpg', icon: 'file-image', size: '2 MB' },
];

function AttachmentExample({ role, bulk, availability, layout }: AttachmentVariant) {
    const variant = `Role=${role}, Type=List, Bulk=${bulk}, Availability=${availability}, Layout=${layout}`;
    const deleted = availability === 'false';
    const partial = availability === 'partial';
    const fileStyle = layout === 'Wrap' ? { width: 'calc(50% - 2px)' } : undefined;
    const wrapperLayout = layout === 'Vertical' ? 'vertical' : layout === 'Horizontal' ? 'horizontal' : 'wrap';
    const files = deleted
        ? <DeletedFile bulk={bulk} role={role} />
        : !bulk
            ? <FileCard name="Portfolio.pdf" icon="file-pdf" size="2 MB" />
            : partial
                ? (
                    <>
                        <FileCard {...fullAttachments[0]} style={fileStyle} />
                        <FileCard {...fullAttachments[1]} style={fileStyle} />
                        <FileCard {...fullAttachments[2]} style={fileStyle} />
                        <DeletedFile bulk={false} role={role} />
                    </>
                )
                : fullAttachments.map(file => <FileCard key={file.name} {...file} style={fileStyle} />);

    return (
        <Variant key={variant} component="Attachment" variant={variant}>
            <ChatMessageGroup
                type={nativeRole(role)}
                author={null}
                avatar={null}
                style={{ width: layout === 'Vertical' ? 174 : 200 }}
            >
                <FileBoxWrapper layout={wrapperLayout}>
                    {files}
                </FileBoxWrapper>
                {bulk && !deleted && <DownloadAll />}
            </ChatMessageGroup>
        </Variant>
    );
}

export function AttachmentExamples() {
    return (
        <>
            {(['Sender', 'Receiver'] as const).map(role => (
                <Frame key={role} name={`${role} attachments`} layout="row" gap={24} align="start">
                    {attachmentVariants.filter(item => item.role === role).map(item => (
                        <AttachmentExample key={`${item.bulk}-${item.availability}-${item.layout}`} {...item} />
                    ))}
                </Frame>
            ))}
        </>
    );
}

export function AiMessageBubbleExamples() {
    const prompt = 'Longer Prompt Message That Takes Multiple Rows And Could Be Expanded';
    const actions = (
        <>
            <Button icon="copy" fillMode="flat" size="small" aria-label="Copy" />
            <Button icon="arrow-rotate-cw" fillMode="flat" size="small" aria-label="Retry" />
            <Button icon="download" fillMode="flat" size="small" aria-label="Download" />
        </>
    );

    return (
        <>
            <Variant component="AI Message Bubble" variant="Role=Sender, State=Collapsed" style={{ width: 288 }}>
                <ChatBubble expandable content={<span className="k-chat-bubble-text">{prompt}</span>} />
            </Variant>
            <Variant component="AI Message Bubble" variant="Role=AI Model, State=Default" style={{ width: 288 }}>
                <ChatBubble content={<span className="k-chat-bubble-text">Output Text Message</span>} />
                <Toolbar size="small" fillMode="flat">{actions}</Toolbar>
            </Variant>
            <Variant component="AI Message Bubble" variant="Role=Sender, State=Expanded" style={{ width: 288 }}>
                <ChatBubble expandable expanded content={<span className="k-chat-bubble-text">{prompt}</span>} />
            </Variant>
        </>
    );
}

export function PinningToolbarExamples() {
    return (
        <>
            <Variant component="Pinning Toolbar" variant="Participant=Receiver, Content=Reply" style={{ width: 398 }}>
                <Reference role="receiver" text="Quick Reply Of Receiver’s Message" pinned />
            </Variant>
            <Variant component="Pinning Toolbar" variant="Participant=Sender, Content=Reply" style={{ width: 398 }}>
                <Reference role="sender" text="Quick Reply Of Sender’s Message" pinned />
            </Variant>
            <Variant component="Pinning Toolbar" variant="Participant=Receiver, Content=Attachment" style={{ width: 398 }}>
                <ChatMessageReference
                    type="receiver"
                    content={<FileCard name="Portfolio.pdf" icon="file-pdf" size="2 MB" />}
                    closeable
                    pinned
                />
            </Variant>
            <Variant component="Pinning Toolbar" variant="Participant=Sender, Content=Attachment" style={{ width: 398 }}>
                <ChatMessageReference
                    type="sender"
                    content={<FileCard name="Portfolio.pdf" icon="file-pdf" size="2 MB" />}
                    closeable
                    pinned
                />
            </Variant>
        </>
    );
}

export function ReplyExamples() {
    return (
        <>
            <Variant component="Reply" variant="Participant=Receiver" style={{ width: 260 }}>
                <ChatMessageReference type="receiver" content="Quick Reply Of Receiver’s Message" closeable />
            </Variant>
            <Variant component="Reply" variant="Participant=Sender" style={{ width: 260 }}>
                <ChatMessageReference type="sender" content="Quick Reply Of Sender’s Message" closeable />
            </Variant>
        </>
    );
}

export function QuickReplyExamples() {
    const components = [
        { name: 'Conversational UI', text: 'Quick Reply', themeColor: 'primary' as const },
        { name: 'AI Integration', text: 'Prompt Suggestion', themeColor: undefined },
    ];
    const states = [
        { name: 'Normal', props: {} },
        { name: 'Hover', props: { hover: true } },
        { name: 'Active', props: { active: true } },
        { name: 'Focus', props: { focus: true } },
    ];

    return components.flatMap(({ name, text, themeColor }) => states.map(({ name: state, props }) => {
        const variant = `Component=${name}, State=${state}`;
        return (
            <Variant key={variant} component="Quick Reply and Suggestions" variant={variant}>
                <div style={{ width: 400 }} data-figma-component-part=".k-suggestion">
                    <SuggestionContext>
                        <SuggestionGroup style={{ position: 'relative', left: 3 }}>
                            <Suggestion text={text} themeColor={themeColor} {...props} />
                        </SuggestionGroup>
                    </SuggestionContext>
                </div>
            </Variant>
        );
    }));
}

function TypingTools() {
    return (
        <>
            <IconButton icon="paperclip" fillMode="clear" rounded="full" size="small" aria-label="Attach file" />
            <div className="k-spacer" />
        </>
    );
}

function TypingAreaExample({ feature }: { feature: 'Default' | 'Reply' | 'Upload' | 'Prompt Suggestions' }) {
    const variant = `Feature=${feature}`;
    const reference = feature === 'Reply'
        ? <Reference role="receiver" text="Quick Reply Of Receiver’s Message" />
        : undefined;
    const files = feature === 'Upload'
        ? (
            <FileBoxWrapper layout="horizontal">
                <FileCard name="CV-Image.jpg" icon="file-image" size="15 MB" />
                <FileCard name="CV-Image.jpg" icon="file-image" size="15 MB" />
            </FileBoxWrapper>
        )
        : undefined;
    const suggestions = feature === 'Prompt Suggestions'
        ? (
            <div style={{ position: 'relative', width: 358, height: 34, overflow: 'hidden' }} data-figma-name="Suggestions Container">
                <div style={{ position: 'absolute', inset: 0, width: 358, height: 34, overflow: 'hidden' }} data-figma-name="Suggestions Slot">
                    <SuggestionContext>
                        <SuggestionGroup style={{ position: 'relative', left: 3, height: 34 }}>
                            <Suggestion data-figma-name="Quick Reply and Suggestions" text="Prompt Suggestion 1" style={{ position: 'absolute', left: -166.5, top: 0 }} />
                            <Suggestion data-figma-name="Quick Reply and Suggestions" text="Prompt Suggestion 2" hover style={{ position: 'absolute', left: 6.5, top: 0 }} />
                            <Suggestion data-figma-name="Quick Reply and Suggestions" text="Prompt Suggestion 3" style={{ position: 'absolute', left: 181.5, top: 0 }} />
                            <Suggestion data-figma-name="Quick Reply and Suggestions" text="Prompt Suggestion 4" style={{ position: 'absolute', left: 356.5, top: 0 }} />
                        </SuggestionGroup>
                    </SuggestionContext>
                </div>
                <span
                    data-figma-name="Gradient"
                    aria-hidden="true"
                    style={{ position: 'absolute', left: 15, top: 34, width: 15, height: 32, background: 'linear-gradient(to right, var(--kendo-color-app-surface), transparent)' }}
                />
                <span
                    data-figma-name="Gradient"
                    aria-hidden="true"
                    style={{ position: 'absolute', left: 358, top: 34, width: 15, height: 32, background: 'linear-gradient(to left, var(--kendo-color-app-surface), transparent)' }}
                />
            </div>
        )
        : undefined;
    const heights = { Default: 178, Reply: 242, Upload: 234, 'Prompt Suggestions': 224 };

    return (
        <Variant
            component="Typing Area"
            variant={variant}
            style={{
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: feature === 'Prompt Suggestions' ? 12 : 0,
                padding: 20,
                width: 398,
                height: heights[feature],
            }}
        >
            {suggestions}
            <PromptBox
                lineMode="auto"
                isExpanded
                placeholder="Type A Message"
                header={reference || files}
                endAffix={<TypingTools />}
                style={{ width: 358 }}
            />
        </Variant>
    );
}

export function TypingAreaExamples() {
    return (
        <>
            <TypingAreaExample feature="Default" />
            <TypingAreaExample feature="Reply" />
            <TypingAreaExample feature="Upload" />
            <TypingAreaExample feature="Prompt Suggestions" />
        </>
    );
}

function ChatTitle({ title, image, icon }: { title: string; image?: string; icon?: string }) {
    return (
        <ChatHeader fillMode="flat" data-figma-preserve-negative-margins="">
            <div data-figma-name="Title" style={{ display: 'flex', alignItems: 'center', gap: 8, width: 160, height: 24 }}>
                {image
                    ? <Avatar type="image" size="small"><img src={image} alt="" /></Avatar>
                    : icon && <Icon icon={icon} />}
                <span>{title}</span>
            </div>
            <span className="k-spacer" />
        </ChatHeader>
    );
}

function ChatContextMenu() {
    return (
        <div style={{ position: 'absolute', top: 0, right: 0, zIndex: 1 }} data-figma-name="Message actions menu" data-figma-preserve-popup-position="">
            <Popup
                positionMode="absolute"
                offset={{ top: 0, left: 0 }}
                style={{ width: 120 }}
            >
                <MenuList>
                    <MenuListItem text="Reply" />
                    <MenuListItem text="Copy" />
                    <MenuListItem text="Pin" />
                    <MenuListItem text="Delete" />
                </MenuList>
            </Popup>
        </div>
    );
}

function ChatScenario({ scenario }: { scenario: 'Person-to-Person Chat' | 'Person-to-AI' | 'Person-to-Bot' }) {
    const isPersonToPerson = scenario === 'Person-to-Person Chat';
    const isPersonToAI = scenario === 'Person-to-AI';
    const title = isPersonToPerson ? 'Person 2' : isPersonToAI ? 'Ask AI Assistant' : 'Chat Bot';
    const header = (
        <ChatTitle
            title={title}
            image={!isPersonToAI ? avatar : undefined}
            icon={isPersonToAI ? 'sparkles' : undefined}
        />
    );
    const pinned = isPersonToPerson
        ? <Reference role="sender" text="Quick Reply Of Sender’s Message" pinned />
        : undefined;
    const suggestions = isPersonToAI
        ? (
            <div style={{ position: 'relative', width: 358, height: 34, overflow: 'hidden' }} data-figma-name="Suggestions Container">
                <SuggestionGroup
                    data-figma-name="Suggestions Slot"
                    layout="scrollable"
                    style={{ position: 'absolute', inset: 0, width: 358, height: 34 }}
                >
                    <Suggestion data-figma-name="Quick Reply and Suggestions" text="Prompt Suggestion 2" />
                    <Suggestion data-figma-name="Quick Reply and Suggestions" text="Prompt Suggestion 3" />
                </SuggestionGroup>
            </div>
        )
        : undefined;
    const botQuickReplies = !isPersonToPerson && !isPersonToAI
        ? (
            <div data-figma-name="Quick Replies" style={{ position: 'relative', width: 358, height: 34, overflow: 'hidden' }}>
                <SuggestionGroup
                    data-figma-name="Quick Replies Slot"
                    layout="scrollable"
                    style={{ position: 'absolute', left: -68, top: 0, width: 358, height: 34 }}
                >
                    <Suggestion data-figma-name="Quick Reply and Suggestions" text="Quick Reply 1" />
                    <Suggestion data-figma-name="Quick Reply and Suggestions" text="Quick Reply 2" hover />
                    <Suggestion data-figma-name="Quick Reply and Suggestions" text="Quick Reply 3" />
                    <Suggestion data-figma-name="Quick Reply and Suggestions" text="Quick Reply 4" />
                </SuggestionGroup>
            </div>
        )
        : undefined;
    const files = isPersonToPerson
        ? (
            <FileBoxWrapper layout="horizontal">
                <FileCard name="CV-Image.jpg" icon="file-image" size="15 MB" />
                <FileCard name="CV-Image.jpg" icon="file-image" size="15 MB" />
            </FileBoxWrapper>
        )
        : undefined;
    const variant = `Scenario=${scenario}`;

    return (
        <Variant component="Chat" variant={variant} style={{ width: 400, height: 600 }}>
            <Chat
                header={header}
                pinned={pinned}
                files={files}
                suggestedActions={suggestions}
                promptBoxProps={{ placeholder: 'Type A Message', lineMode: 'auto', isExpanded: true }}
                style={{ width: 400, height: 600 }}
            >
                <ChatTimestamp>Monday, June 9, 2025</ChatTimestamp>
                {isPersonToPerson && <ChatContextMenu />}
                {isPersonToPerson && (
                    <>
                        <ChatMessageGroup type="receiver" author="Person 2" avatar={avatar} style={{ width: 288 }}>
                            <ChatMessage text="This Message Was Removed By Its Sender." removed time={null} status={null} />
                        </ChatMessageGroup>
                        <ChatMessageGroup type="sender" author="Person 1" avatar={avatar} style={{ width: 288 }}>
                            <ChatMessage text="Message Text" selected time="6/9/2025 3:42 AM" status="Seen" statusIcon="check" />
                        </ChatMessageGroup>
                        <ChatMessageGroup type="receiver" author="Person 2" avatar={avatar} style={{ width: 288 }}>
                            <ChatMessage
                                text="Message Text With Attachment"
                                files={<FileBoxWrapper layout="horizontal"><FileCard name="Portfolio.pdf" icon="file-pdf" size="2 MB" /></FileBoxWrapper>}
                                time={null}
                                status={null}
                            />
                        </ChatMessageGroup>
                    </>
                )}
                {isPersonToAI && (
                    <>
                        <ChatMessageGroup type="sender" author={null} avatar={null} fullWidth style={{ width: 358 }}>
                            <ChatMessage
                                text="Longer Prompt Message That Takes Multiple Rows And Could Be Expanded"
                                expandable
                                expanded
                                time={null}
                                status={null}
                            />
                        </ChatMessageGroup>
                        <ChatMessageGroup type="receiver" author={null} avatar={null} fullWidth style={{ width: 358 }}>
                            <ChatMessage
                                text="Full Width Output Message With Attachments And Toolbar With Actions"
                                files={<FileBoxWrapper layout="horizontal"><FileCard name="Portfolio.pdf" icon="file-pdf" size="2 MB" /></FileBoxWrapper>}
                                toolbar
                                toolbarItems={[
                                    <Button key="copy" icon="copy" fillMode="flat" size="small" aria-label="Copy" />,
                                    <Button key="retry" icon="arrow-rotate-cw" fillMode="flat" size="small" aria-label="Retry" />,
                                    <Button key="download" icon="download" fillMode="flat" size="small" aria-label="Download" />,
                                ]}
                                time={null}
                                status={null}
                            />
                        </ChatMessageGroup>
                    </>
                )}
                {!isPersonToAI && !isPersonToPerson && (
                    <>
                        <ChatMessageGroup type="receiver" author="Chat Bot" avatar={avatar} style={{ width: 288 }}>
                            <ChatMessage text="Message Text" time={null} status={null} />
                        </ChatMessageGroup>
                        {botQuickReplies}
                    </>
                )}
            </Chat>
        </Variant>
    );
}

export function ChatExamples() {
    return (
        <>
            <ChatScenario scenario="Person-to-Person Chat" />
            <ChatScenario scenario="Person-to-AI" />
            <ChatScenario scenario="Person-to-Bot" />
        </>
    );
}

export function MessageListExample() {
    return (
        <Variant component="Message List" variant="">
            <Chat
                data-figma-message-list-context=""
                empty
                style={{ width: 400, height: 600 }}
            />
        </Variant>
    );
}

export function AttachmentPrefixExample() {
    return (
        <FileBoxWrapper
            data-figma-component="Attachments in TextArea Prefix"
            data-figma-variant=""
            layout="horizontal"
            style={{ width: 504, height: 54 }}
        >
            <FileCard name="Cover_Letter.docs" icon="file-word" size="2 MB" />
            <FileCard name="CV.pdf" icon="file-pdf" size="2 MB" />
            <FileCard name="Self_Presentation.mp4" icon="file-video" size="2 MB" />
        </FileBoxWrapper>
    );
}

function BaseIdentity({ name, children }: { name: string; children: ReactNode }) {
    return (
        <Frame
            name={name}
            gap={0}
            data-figma-define={name}
            data-figma-name={name}
        >
            {children}
        </Frame>
    );
}

function BaseMessageContentExample({ variant }: { variant: 'Text Only' | 'Text and Reply' | 'Text and Attachment' }) {
    const content = variant === 'Text and Reply'
        ? (
            <>
                <span className="k-chat-bubble-text">Message Text</span>
                <Reference role="receiver" text="Quick Reply Of Receiver’s Message" />
            </>
        )
        : <span className="k-chat-bubble-text">Message Text</span>;
    const files = variant === 'Text and Attachment'
        ? <FileBoxWrapper layout="horizontal"><FileCard name="Portfolio.pdf" icon="file-pdf" size="2 MB" /></FileBoxWrapper>
        : undefined;

    return (
        <Variant component="Message Content" variant={`Content=${variant}`}>
            <div style={{ width: 288 }} data-figma-component-part=".k-chat-bubble">
                <ChatMessageGroup type="receiver" author={null} avatar={null}>
                    <ChatMessage
                        content={content}
                        text={null}
                        files={files}
                        time={null}
                        status={null}
                    />
                </ChatMessageGroup>
            </div>
        </Variant>
    );
}

function BaseStatusExample({ status, icon }: { status: 'Seen' | 'Failed to send'; icon: 'check' | 'warning-triangle' }) {
    return (
        <Variant component="Status" variant={`Status=${status}`}>
            <div style={{ width: 288 }} data-figma-component-part=".k-message-status">
                <ChatMessage text={null} time={null} status={status} statusIcon={icon} selected />
            </div>
        </Variant>
    );
}

function BaseQuickReply() {
    return (
        <BaseIdentity name="_Base Quick Reply ">
            <SuggestionContext>
                <SuggestionGroup style={{ position: 'relative', left: 3 }}>
                    <Suggestion text="Quick Reply" themeColor="primary" />
                </SuggestionGroup>
            </SuggestionContext>
        </BaseIdentity>
    );
}

function BaseMessageActionsToolbar() {
    return (
        <BaseIdentity name="Message Actions Toolbar">
            <Toolbar size="small" fillMode="flat">
                <Button icon="copy" fillMode="flat" size="small" aria-label="Copy" />
                <Button icon="arrow-rotate-cw" fillMode="flat" size="small" aria-label="Retry" />
                <Button icon="download" fillMode="flat" size="small" aria-label="Download as PDF" />
            </Toolbar>
        </BaseIdentity>
    );
}

export function ChatBaseExamples() {
    return (
        <Frame name="Chat base components" layout="row" gap={48} align="start">
            <BaseIdentity name="_Base Message Bubble">
                <ChatBubble content={<span className="k-chat-bubble-text">Message Text</span>} />
            </BaseIdentity>
            <BaseQuickReply />
            <BaseIdentity name="_Base Attachment">
                <FileBoxWrapper layout="horizontal">
                    <FileCard name="Portfolio.pdf" icon="file-pdf" size="2 MB" style={{ width: 174 }} />
                </FileBoxWrapper>
            </BaseIdentity>
            <BaseIdentity name="Author">
                <ChatMessageGroup author="Author" avatar={null} />
            </BaseIdentity>
            <BaseIdentity name="Message Time">
                <ChatMessage text={null} status={null} time="6/9/2025 3:42 AM" selected />
            </BaseIdentity>
            <BaseMessageActionsToolbar />
            <BaseIdentity name="Time Stamp">
                <ChatTimestamp>Monday, June 9, 2025</ChatTimestamp>
            </BaseIdentity>
        </Frame>
    );
}

export function MessageContentExamples() {
    return (
        <>
            <BaseMessageContentExample variant="Text Only" />
            <BaseMessageContentExample variant="Text and Reply" />
            <BaseMessageContentExample variant="Text and Attachment" />
        </>
    );
}

export function StatusExamples() {
    return (
        <>
            <BaseStatusExample status="Seen" icon="check" />
            <BaseStatusExample status="Failed to send" icon="warning-triangle" />
        </>
    );
}

function SchematicBar({ width, style = {} }: { width: number; style?: CSSProperties }) {
    return (
        <span
            style={{
                display: 'block',
                width,
                height: 6,
                borderRadius: 20,
                background: 'var(--kendo-color-primary-emphasis)',
                ...style,
            }}
        />
    );
}

export function ChatSchematic() {
    const scale = 19 / 26;
    return (
        <div
            aria-hidden="true"
            inert
            style={{ position: 'relative', width: 'max-content', minWidth: 276, transform: `scale(${scale})` }}
        >
            <div style={{ position: 'relative', width: '100%', height: 243, background: 'var(--kendo-color-primary-subtle)' }} />
            <SchematicBar
                width={90}
                style={{
                    position: 'absolute',
                    left: 94,
                    top: 23,
                    background: 'var(--kendo-color-primary-subtle-active)',
                    boxShadow: 'inset 0 0 0 1px color-mix(in srgb, var(--kendo-color-border) 35%, transparent)',
                }}
            />
            <div
                data-figma-name="Receiver message silhouette"
                style={{
                    position: 'absolute',
                    left: 16,
                    top: 48,
                    width: 189,
                    height: 58,
                    borderRadius: '12px 12px 12px 2px',
                    background: 'var(--kendo-color-app-surface)',
                    boxShadow: '0 1px 2px rgb(0 0 0 / 8%)',
                }}
            >
                <SchematicBar width={163} style={{ position: 'absolute', left: 13, top: 16 }} />
                <SchematicBar width={116} style={{ position: 'absolute', left: 13, top: 36 }} />
            </div>
            <div
                data-figma-name="Sender message silhouette"
                style={{
                    position: 'absolute',
                    left: 153,
                    top: 118,
                    width: 71,
                    height: 38,
                    borderRadius: '12px 12px 2px 12px',
                    background: 'var(--kendo-color-primary)',
                    boxShadow: '0 1px 2px rgb(57 88 172 / 20%)',
                }}
            >
                <SchematicBar width={45} style={{ position: 'absolute', left: 13, top: 16, background: 'var(--kendo-color-app-surface)' }} />
            </div>
            <div style={{ position: 'absolute', left: 228, top: 122 }}>
                <Avatar type="icon" size="small" rounded="full" themeColor="primary">
                    <Icon icon="user" />
                </Avatar>
            </div>
            <div style={{ position: 'relative', paddingTop: 1, background: 'var(--kendo-color-app-surface)' }}>
                <div style={{ display: 'flex', width: 'max-content' }}>
                    <Textbox
                        aria-label="Illustrated message input"
                        size="large"
                        fillMode="flat"
                        placeholder=""
                        showClearButton={false}
                        showValidationIcon={false}
                        separators={false}
                        prefix={<SchematicBar width={75} style={{ background: 'var(--kendo-color-primary)' }} />}
                        style={{ width: 234 }}
                    />
                    <IconButton icon="paper-plane" size="large" fillMode="flat" themeColor="primary" aria-label="Send message" />
                </div>
                <div
                    style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        width: '100%',
                        height: 1,
                        background: 'color-mix(in srgb, var(--kendo-color-border) 35%, transparent)',
                    }}
                />
            </div>
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    pointerEvents: 'none',
                    boxShadow: 'inset 0 0 0 1px color-mix(in srgb, var(--kendo-color-border) 35%, transparent)',
                }}
            />
        </div>
    );
}
