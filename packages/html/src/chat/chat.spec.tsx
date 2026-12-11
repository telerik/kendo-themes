import { classNames } from '../misc';
import { IconButton } from '../button';
import { IconFloatingActionButton } from '../fab';
import { PromptBox, KendoPromptBoxProps } from '../prompt-box';
import { KendoComponent } from '../_types/component';
import { CHAT_FOLDER_NAME, CHAT_MODULE_NAME } from './constants';
const CHAT_CLASSNAME = 'k-chat';

const states = [];

const options = {};

export type KendoChatProps = {
    header?: React.JSX.Element;
    dir?: "ltr" | "rtl",
    suggestedActions?: React.JSX.Element,
    files?: React.JSX.Element,
    pinned?: string | React.JSX.Element,
    replied?: string | React.JSX.Element,
    generating?: boolean;
    tools?: React.JSX.Element | React.JSX.Element[];
    value?: string;
    empty?: boolean;
    scrollToBottom?: boolean;
    scrollbar?: boolean;
    promptBoxProps?: Partial<KendoPromptBoxProps>;
}

const defaultTools = <>
    <IconButton key="paperclip" icon="paperclip" fillMode="clear" rounded="full" size="small" aria-label="Attach file" />
    <div className="k-spacer"></div>
</>;

const defaultOptions = {
    tools: defaultTools,
};

/**
 * @aria {role="log"} The role of the Chat message list must imply that there is a log (list) of messages.
 * @aria {aria-label} Announces the purpose of the Chat message list (for example, 'Message list').
 * @aria {aria-live="polite"} Announces new messages in the Chat message list.
 * @aria {tabindex="0"} The Chat bubble must be focusable.
 * @aria {tabindex="-1"} The Chat bubble typing indicator should not be focusable.
 * @aria {role="group"} Indicates that the suggestion container element is a group.
 * @aria {role="button"} The suggestion elements, the download button, the reference close button and the expandable indicator must be exposed as buttons.
 * @aria {tabindex="0"} The suggestion elements and the expandable indicator must be part of the page tab sequence.
 * @aria {aria-label|title} The download button, the reference close button and the expandable indicator must be properly labelled.
 * @ux {Message list} Displays a scrollable list of messages from the user and the agent.
 * @ux {Input} A text input at the bottom lets the user compose and send messages.
 * @ux {Toolbar} An optional toolbar above the input provides additional actions.
 * @ux {Typing indicator} Shows an animated indicator while the other party is responding.
 * @ux {Suggestions} Displays quick-reply suggestion chips above the input.
 */
export const Chat: KendoComponent<KendoChatProps & React.HTMLAttributes<HTMLDivElement>> = (
    props: KendoChatProps &
        React.HTMLAttributes<HTMLDivElement>
) => {
    const {
        header,
        dir,
        suggestedActions,
        files,
        pinned,
        replied,
        generating,
        tools = defaultOptions.tools,
        value,
        empty,
        scrollToBottom,
        scrollbar,
        promptBoxProps,
        ...other
    } = props;

    return (
        <div
            {...other}
            className={classNames(
                CHAT_CLASSNAME,
                props.className
            )} dir={dir}>
            {header}
            <div className="k-message-list" role="log" aria-label="Message list" aria-live="polite">
                {pinned}
                <div className={classNames("k-message-list-content",
                        empty && "k-message-list-content-empty"
                )}>
                    {props.children}
                </div>
                {scrollToBottom && <div className="k-chat-scroll-to-bottom-container">
                        <IconFloatingActionButton themeColor="base" icon="arrow-down" size="small" />
                    </div>}
            </div>
            {scrollbar && <div className="k-separator"></div>}
            <div className="k-message-box-wrapper">
                {suggestedActions}
                <PromptBox
                    lineMode='multi'
                    placeholder="Type a message"
                    generating={generating}
                    value={value}
                    header={
                        files || replied ?
                            <>
                                {replied}
                                {files}
                            </>
                            : undefined
                    }
                    endAffix={tools}
                    {...promptBoxProps}
                />
            </div>
        </div>

    );
};

Chat.states = states;
Chat.options = options;
Chat.className = CHAT_CLASSNAME;
Chat.defaultOptions = defaultOptions;
Chat.moduleName = CHAT_MODULE_NAME;
Chat.folderName = CHAT_FOLDER_NAME;

/**
 * @keyboard {ArrowUp} Selects and focuses the previous Chat bubble
 * @keyboard {ArrowDown} Selects and focuses the next Chat bubble
 * @keyboard {Home} Selects and focuses the first Chat bubble
 * @keyboard {End} Selects and focuses the last Chat bubble
 * @keyboard {Enter or Space} Triggers a click action on the element.
 * @keyboard {Enter} Sends the message.
 * @keyboard {Shift + Enter} Start a new line in the textarea message box.
 *
 * @see https://www.w3.org/TR/wai-aria-1.2/#log WAI-ARIA specification for log
 */

export default Chat;
