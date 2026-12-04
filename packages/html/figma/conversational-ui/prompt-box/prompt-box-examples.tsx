import { IconButton } from '../../../src/button';
import { FileBox, FileBoxWrapper } from '../../../src/file-box';
import PromptBox, { type KendoPromptBoxProps } from '../../../src/prompt-box/prompt-box.spec';

type FigmaName = {
    'data-figma-name': string;
};

type ButtonConfig = NonNullable<KendoPromptBoxProps['uploadButtonConfig']> & FigmaName;
type SpeechToTextButtonConfig =
    Extract<NonNullable<KendoPromptBoxProps['speechToTextButtonConfig']>, object> & FigmaName;

const uploadButtonConfig: ButtonConfig = {
    'data-figma-name': 'Button',
};

const speechToTextButtonConfig: SpeechToTextButtonConfig = {
    'data-figma-name': 'SpeechToTextButton',
};

const actionButtonConfig: ButtonConfig = {
    'data-figma-name': 'Button',
};

type PromptBoxExampleProps = {
    lineMode: 'single' | 'auto' | 'multi';
    expanded?: boolean;
    attachments?: boolean;
    variant: string;
};

function AddPromptButton() {
    return (
        <IconButton
            icon="plus"
            size="small"
            fillMode="flat"
            rounded="full"
            aria-label="Add to prompt"
            data-figma-name="Button"
        />
    );
}

function AttachmentHeader() {
    return (
        <FileBoxWrapper
            scrollingPosition="start"
            data-figma-name="Attachments"
            data-figma-slot="Attachments Slot"
        >
            {[ 'first', 'second' ].map(file => (
                <FileBox
                    key={file}
                    icon="file-pdf"
                    name="CV-Image.jpg"
                    size="15 MB"
                    data-figma-name="Attachment"
                />
            ))}
        </FileBoxWrapper>
    );
}

export function PromptBoxExample({
    lineMode,
    expanded = false,
    attachments = false,
    variant,
}: PromptBoxExampleProps) {
    const expandedAffix = expanded ? (
        <>
            <AddPromptButton />
            <div className="k-spacer" aria-hidden="true" />
        </>
    ) : undefined;

    return (
        <PromptBox
            data-figma-component="PromptBox"
            data-figma-variant={variant}
            data-figma-name="Content"
            lineMode={lineMode}
            isExpanded={expanded}
            placeholder="Type A Message"
            startAffix={expanded ? undefined : <AddPromptButton />}
            endAffix={expandedAffix}
            header={attachments ? <AttachmentHeader /> : undefined}
            uploadButtonConfig={uploadButtonConfig}
            speechToTextButtonConfig={speechToTextButtonConfig}
            actionButtonConfig={actionButtonConfig}
            style={{ width: lineMode === 'multi' ? 320 : 319 }}
        />
    );
}
