import { IconButton } from '../../../src/button';
import { FileBox, FileBoxWrapper } from '../../../src/file-box';
import PromptBox, { type KendoPromptBoxProps } from '../../../src/prompt-box/prompt-box.spec';

const buttonVariant = 'Size=Small, Fill Mode=Flat, Theme Color=Base, Content=Icon Only, State=Normal';
const disabledActionVariant = 'Size=Small, Fill Mode=Solid, Theme Color=Base, Content=Icon Only, State=Disabled';
const speechToTextButtonVariant = 'Size=Small, Fill Mode=Flat, State=Normal';
const attachmentVariant = 'Role=Receiver, Type=List, Bulk=false, Availability=true, Layout=Vertical';

type FigmaButtonIdentity = {
    'data-figma-name': string;
    'data-figma-instance': string;
    'data-figma-instance-variant': string;
};

type ButtonConfig = NonNullable<KendoPromptBoxProps['uploadButtonConfig']> & FigmaButtonIdentity;
type SpeechToTextButtonConfig =
    Extract<NonNullable<KendoPromptBoxProps['speechToTextButtonConfig']>, object> & FigmaButtonIdentity;

const uploadButtonConfig: ButtonConfig = {
    'data-figma-name': 'Button',
    'data-figma-instance': 'Button',
    'data-figma-instance-variant': buttonVariant,
};

const speechToTextButtonConfig: SpeechToTextButtonConfig = {
    'data-figma-name': 'SpeechToTextButton',
    'data-figma-instance': 'SpeechToTextButton',
    'data-figma-instance-variant': speechToTextButtonVariant,
};

const actionButtonConfig: ButtonConfig = {
    'data-figma-name': 'Button',
    'data-figma-instance': 'Button',
    'data-figma-instance-variant': disabledActionVariant,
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
            data-figma-instance="Button"
            data-figma-instance-variant={buttonVariant}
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
                    data-figma-instance="Attachment"
                    data-figma-instance-variant={attachmentVariant}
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
