import { Button, IconTextButton } from '../../../src/button';
import { Card, CardBody, CardFooter, CardHeader } from '../../../src/card';
import { Icon } from '../../../src/icon';
import { InputClearValue, InputPrefix, InputSeparator, InputSuffix } from '../../../src/input';
import { PanelBar, PanelBarGroup, PanelBarItem } from '../../../src/panelbar';
import {
    Prompt,
    PromptContent,
    PromptFooter,
    PromptHeader,
    PromptView,
} from '../../../src/prompt';
import { Textarea } from '../../../src/textarea';
import { Toolbar } from '../../../src/toolbar';
import { Column, Frame, Row } from '../../shared/layout';

type PromptViewName = 'Ask AI' | 'Output' | 'More Actions';

const hiddenAttributes = {
    hidden: true,
    'data-figma-hidden': '',
    'aria-hidden': true,
    tabIndex: -1,
};

function iconNode(name: string, layerName = 'Icon Before') {
    return (
        <Icon
            icon={name}
            className="k-button-icon"
            variant="outline"
            data-figma-name={layerName}
        />
    );
}

function buttonEndIcon(name: string) {
    return (
        <Frame
            name="Icon After"
            gap={0}
            data-figma-hidden=""
            hidden
            aria-hidden="true"
        >
            <Icon
                icon={name}
                className="k-button-icon"
                variant="outline"
                data-figma-name="Icon"
            />
        </Frame>
    );
}

function promptToolbar(view: PromptViewName) {
    const selectedAsk = view === 'Ask AI';
    const selectedOutput = view === 'Output';
    const selectedMore = view === 'More Actions';

    return (
        <PromptHeader data-figma-name="Toolbar">
            <Toolbar fillMode="flat">
                <Row name="Toolbar Content" align="center" style={{ width: '100%', justifyContent: 'space-between' }}>
                    <Row name="Left Buttons" gap={8} align="center">
                        <IconTextButton
                            className="k-toolbar-button"
                            icon={iconNode('sparkles')}
                            endIcon={buttonEndIcon('sparkles')}
                            size="medium"
                            fillMode="flat"
                            themeColor="primary"
                            rounded="full"
                            selected={selectedAsk}
                            aria-pressed={selectedAsk}
                            data-figma-name="Button"
                        >
                            Ask Ai
                        </IconTextButton>
                        <IconTextButton
                            className="k-toolbar-button"
                            icon={iconNode('comment')}
                            endIcon={buttonEndIcon('comment')}
                            size="medium"
                            fillMode="flat"
                            themeColor="primary"
                            rounded="full"
                            selected={selectedOutput}
                            aria-pressed={selectedOutput}
                            data-figma-name="Button"
                        >
                            Output
                        </IconTextButton>
                        <Button
                            className="k-toolbar-button"
                            icon={iconNode(selectedMore ? 'more-horizontal' : 'star')}
                            endIcon={buttonEndIcon(selectedMore ? 'more-horizontal' : 'star')}
                            size="medium"
                            fillMode="flat"
                            themeColor="primary"
                            selected
                            aria-label="More actions"
                            aria-pressed="true"
                            data-figma-name="Button"
                            {...(!selectedMore ? hiddenAttributes : {})}
                        />
                    </Row>
                    <Row name="Right Buttons" gap={0} align="center">
                        <Button
                            className="k-toolbar-button"
                            icon={iconNode('x')}
                            endIcon={buttonEndIcon('x')}
                            size="medium"
                            fillMode="flat"
                            themeColor="base"
                            aria-label="Close"
                            data-figma-name="Button"
                            {...hiddenAttributes}
                        />
                    </Row>
                </Row>
            </Toolbar>
        </PromptHeader>
    );
}

function hiddenTextareaAlternatives() {
    return (
        <Frame name="_Base TextArea" gap={8} data-figma-hidden="" hidden aria-hidden="true">
            <Frame
                name="Clear Button"
                gap={0}
                data-figma-hidden=""
                hidden
                aria-hidden="true"
            >
                <InputClearValue value="clear" />
            </Frame>
            <Frame
                name="handle-resize"
                gap={0}
                data-figma-hidden=""
                hidden
                aria-hidden="true"
            >
                <Icon icon="handle-resize" size="xlarge" variant="outline" />
            </Frame>
            <InputPrefix
                data-figma-name="Prefix"
                data-figma-hidden=""
                hidden
            >
                {iconNode('envelope', 'Icon')}
            </InputPrefix>
            <InputSeparator
                direction="horizontal"
                data-figma-name="Separator Before"
                data-figma-hidden=""
                hidden
            />
            <InputSeparator
                direction="horizontal"
                data-figma-name="Separator After"
                data-figma-hidden=""
                hidden
            />
            <InputSuffix
                data-figma-name="Suffix"
                data-figma-hidden=""
                hidden
            >
                {iconNode('envelope', 'Icon')}
            </InputSuffix>
        </Frame>
    );
}

export function AskAiExample() {
    return (
        <Prompt
            data-figma-name="AIPrompt"
            data-figma-component="AIPrompt"
            data-figma-variant="View=Ask AI"
            style={{ width: 400 }}
        >
            {promptToolbar('Ask AI')}
            <PromptContent data-figma-name="Views" data-figma-slot="Views">
                <PromptView data-figma-name="Frame Ask/Generate">
                    <Frame name="Body" style={{ width: '100%' }}>
                        <Textarea
                            data-figma-name="TextArea"
                            style={{ width: '100%' }}
                            resize="none"
                            rows={2}
                            fillMode="solid"
                            placeholder="Ask Or Generate Content With Ai .."
                            aria-label="Ask or generate content with AI"
                        />
                    </Frame>
                    {hiddenTextareaAlternatives()}
                </PromptView>
            </PromptContent>
            <PromptFooter data-figma-name="Footer">
                <Row name="Action Buttons" data-figma-slot="Action Buttons" align="center" style={{ width: '100%' }}>
                    <IconTextButton
                        icon={iconNode('sparkles')}
                        endIcon={buttonEndIcon('sparkles')}
                        size="medium"
                        fillMode="solid"
                        themeColor="primary"
                        rounded="full"
                        data-figma-name="Button"
                    >
                        Generate
                    </IconTextButton>
                </Row>
                <Button
                    icon={iconNode('stop')}
                    endIcon={buttonEndIcon('stop', 'stop-sm')}
                    size="medium"
                    fillMode="flat"
                    themeColor="base"
                    aria-label="Paste"
                    data-figma-name="Button"
                    {...hiddenAttributes}
                />
            </PromptFooter>
        </Prompt>
    );
}

const responseText = 'Reply From AI Is Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Curabitur Molestie Mauris Ac Ante Accumsan Cursus. Aliquam Feugiat Lacus Nunc, Eget Pellentesque Tellus Viverra Ut. Sed Vel Dolor Feugiat, Euismod Urna Et, Facilisis Massa. Mauris Id Ex Ac Mi Condimentum Convallis. Aenean Eu Dolor Ante.';

function hiddenCardFooterAlternatives() {
    return (
        <Frame
            name="_Base Card Footer"
            gap={8}
            data-figma-hidden=""
            hidden
            aria-hidden="true"
        >
            <Frame
                name="Card Footer Vertical Slot"
                gap={8}
                data-figma-hidden=""
                hidden
                aria-hidden="true"
            >
                {Array.from({ length: 2 }, (_, index) => (
                    <IconTextButton
                        key={index}
                        icon={iconNode('star')}
                        endIcon={buttonEndIcon('star')}
                        size="medium"
                        fillMode="flat"
                        themeColor="primary"
                        data-figma-name="Button"
                    >
                        Button
                    </IconTextButton>
                ))}
            </Frame>
        </Frame>
    );
}

export function OutputExample() {
    return (
        <Prompt
            data-figma-name="AIPrompt"
            data-figma-component="AIPrompt"
            data-figma-variant="View=Output"
            style={{ width: 400 }}
        >
            {promptToolbar('Output')}
            <PromptContent data-figma-name="Views" data-figma-slot="Views">
                <PromptView data-figma-name="Frame Output History">
                    <Card
                        data-figma-name="Card"
                        style={{ width: '100%' }}
                    >
                        <CardHeader
                            title="Generated With AI:"
                            subtitle="Request In Prompt"
                            data-figma-name="Card Header"
                        />
                        <CardBody data-figma-name="Card Body">
                            <Column
                                name="Card Body Slot"
                                gap={0}
                                style={{ width: '100%' }}
                            >
                                <p data-figma-name="Body">{responseText}</p>
                            </Column>
                        </CardBody>
                        <CardFooter data-figma-name="Card Footer">
                            <Row
                                name="Card Footer Horizontal Slot"
                                align="center"
                                style={{ width: '100%', justifyContent: 'space-between' }}
                            >
                                <Row name="Actions Left" align="center" gap={8}>
                                    <IconTextButton
                                        icon={iconNode('copy')}
                                        endIcon={buttonEndIcon('copy')}
                                        size="medium"
                                        fillMode="flat"
                                        themeColor="base"
                                        data-figma-name="Button"
                                    >
                                        Copy
                                    </IconTextButton>
                                    <IconTextButton
                                        icon={iconNode('arrow-rotate-cw')}
                                        endIcon={buttonEndIcon('arrow-rotate-cw')}
                                        size="medium"
                                        fillMode="flat"
                                        themeColor="base"
                                        data-figma-name="Button"
                                    >
                                        Retry
                                    </IconTextButton>
                                </Row>
                                <Row name="Actions Right" align="center" gap={8}>
                                    <Button
                                        icon={iconNode('thumb-up')}
                                        endIcon={buttonEndIcon('thumb-up')}
                                        size="medium"
                                        fillMode="flat"
                                        themeColor="base"
                                        aria-label="Thumbs up"
                                        data-figma-name="Button"
                                    />
                                    <Button
                                        icon={iconNode('thumb-down')}
                                        endIcon={buttonEndIcon('thumb-down')}
                                        size="medium"
                                        fillMode="flat"
                                        themeColor="base"
                                        aria-label="Thumbs down"
                                        data-figma-name="Button"
                                    />
                                </Row>
                            </Row>
                            {hiddenCardFooterAlternatives()}
                        </CardFooter>
                    </Card>
                </PromptView>
            </PromptContent>
        </Prompt>
    );
}

function hiddenPanelBarAlternatives() {
    return (
        <Frame name="PanelBar hidden alternatives" gap={0} data-figma-hidden="" hidden aria-hidden="true">
            <PanelBar data-figma-name="PanelBar Slot">
                <PanelBarItem
                    header
                    expanded
                    text=""
                    {...hiddenAttributes}
                >
                    <PanelBarGroup ariaHidden>
                        <PanelBarItem
                            level={1}
                            disabled
                            text="Child Item Level 1"
                            icon="folder"
                            data-figma-name="_Base PanelBar Child Item"
                            {...hiddenAttributes}
                        />
                        <PanelBarItem
                            level={1}
                            text="Child Item Level 1"
                            icon="folder"
                            data-figma-name="_Base PanelBar Child Item"
                            {...hiddenAttributes}
                        />
                    </PanelBarGroup>
                </PanelBarItem>
                {[ 0, 1 ].map((index) => (
                    <PanelBarItem
                        key={index}
                        header
                        text="Root Item"
                        data-figma-name="_Base PanelBar Root Item"
                        {...hiddenAttributes}
                    >
                        <PanelBarGroup ariaHidden />
                    </PanelBarItem>
                ))}
            </PanelBar>
        </Frame>
    );
}

export function MoreActionsExample() {
    return (
        <Prompt
            data-figma-name="AIPrompt"
            data-figma-component="AIPrompt"
            data-figma-variant="View=More Actions"
            style={{ width: 400 }}
        >
            {promptToolbar('More Actions')}
            <PromptContent data-figma-name="Views" data-figma-slot="Views">
                <PromptView data-figma-name="Frame Actions Menu">
                    <PanelBar data-figma-name="PanelBar">
                        <PanelBarItem
                            header
                            text="Root Item"
                            data-figma-name="_Base PanelBar Root Item"
                        >
                            <PanelBarGroup ariaHidden />
                        </PanelBarItem>
                        <PanelBarItem
                            header
                            expanded
                            selected
                            ariaSelected
                            text="Root Item"
                            data-figma-name="_Base PanelBar Root Item"
                        >
                            <PanelBarGroup data-figma-name="PanelBar Slot">
                                <PanelBarItem
                                    level={0}
                                    expanded
                                    text="Child Item"
                                    icon="folder"
                                    data-figma-name="_Base PanelBar Child Item"
                                >
                                    <PanelBarGroup ariaHidden />
                                </PanelBarItem>
                                <PanelBarItem
                                    level={0}
                                    expanded
                                    text="Child Item"
                                    data-figma-name="_Base PanelBar Child Item"
                                />
                            </PanelBarGroup>
                        </PanelBarItem>
                    </PanelBar>
                    {hiddenPanelBarAlternatives()}
                </PromptView>
            </PromptContent>
        </Prompt>
    );
}
