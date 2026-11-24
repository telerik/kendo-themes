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

type IconOptions = {
    define?: boolean;
    hidden?: boolean;
    instanceName?: string;
    layerName?: string;
    boolName?: string;
};

const hiddenAttributes = {
    hidden: true,
    'data-figma-hidden': '',
    'aria-hidden': true,
    tabIndex: -1,
};

function iconNode(name: string, {
    define = false,
    hidden = false,
    instanceName = name,
    layerName = 'Icon Before',
    boolName = 'Show Icon',
}: IconOptions = {}) {
    return (
        <Icon
            icon={name}
            className="k-button-icon"
            variant="outline"
            data-figma-name={layerName}
            data-figma-bool={boolName}
            data-figma-instance-variant="Style=Outline"
            {...(define ? { 'data-figma-define': instanceName } : { 'data-figma-instance': instanceName })}
            {...(hidden ? { hidden: true, 'data-figma-hidden': '' } : {})}
        />
    );
}

function buttonEndIcon(name: string, instanceName = name) {
    return (
        <Frame
            name="Icon After"
            gap={0}
            data-figma-bool="Show Icon After"
            data-figma-instance-variant="Style=Outline"
            data-figma-hidden=""
            hidden
            aria-hidden="true"
        >
            <Icon
                icon={name}
                className="k-button-icon"
                variant="outline"
                data-figma-name="Icon"
                data-figma-instance={instanceName}
            />
        </Frame>
    );
}

function buttonAttributes(variant: string, define = false, name = 'Button') {
    return {
        'data-figma-name': name,
        ...(define ? { 'data-figma-define': name } : { 'data-figma-instance': name }),
        'data-figma-instance-variant': variant,
    };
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
                            icon={iconNode('sparkles', { define: selectedAsk })}
                            endIcon={buttonEndIcon('sparkles')}
                            size="medium"
                            fillMode="flat"
                            themeColor="primary"
                            rounded="full"
                            selected={selectedAsk}
                            aria-pressed={selectedAsk}
                            {...buttonAttributes(
                                `Size=Medium, Fill Mode=Flat, Theme Color=Primary, Content=Icon & Text, State=${selectedAsk ? 'Selected' : 'Normal'}`,
                                selectedAsk,
                            )}
                        >
                            Ask Ai
                        </IconTextButton>
                        <IconTextButton
                            className="k-toolbar-button"
                            icon={iconNode('comment', { define: selectedOutput })}
                            endIcon={buttonEndIcon('comment')}
                            size="medium"
                            fillMode="flat"
                            themeColor="primary"
                            rounded="full"
                            selected={selectedOutput}
                            aria-pressed={selectedOutput}
                            {...buttonAttributes(
                                `Size=Medium, Fill Mode=Flat, Theme Color=Primary, Content=Icon & Text, State=${selectedOutput ? 'Selected' : 'Normal'}`,
                                selectedOutput,
                            )}
                        >
                            Output
                        </IconTextButton>
                        <Button
                            className="k-toolbar-button"
                            icon={iconNode(selectedMore ? 'more-horizontal' : 'star', { define: selectedMore })}
                            endIcon={buttonEndIcon(selectedMore ? 'more-horizontal' : 'star')}
                            size="medium"
                            fillMode="flat"
                            themeColor="primary"
                            selected
                            aria-label="More actions"
                            aria-pressed="true"
                            {...buttonAttributes('Size=Medium, Fill Mode=Flat, Theme Color=Primary, Content=Icon Only, State=Selected')}
                            {...(!selectedMore ? hiddenAttributes : {})}
                        />
                    </Row>
                    <Row name="Right Buttons" gap={0} align="center">
                        <Button
                            className="k-toolbar-button"
                            icon={iconNode('x', { define: selectedAsk, instanceName: 'close' })}
                            endIcon={buttonEndIcon('x', 'close')}
                            size="medium"
                            fillMode="flat"
                            themeColor="base"
                            aria-label="Close"
                            {...buttonAttributes('Size=Medium, Fill Mode=Flat, Theme Color=Base, Content=Icon Only, State=Normal')}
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
                data-figma-instance="Clear Button"
                data-figma-instance-variant="State=Normal"
                data-figma-hidden=""
                hidden
                aria-hidden="true"
            >
                <InputClearValue value="clear" />
            </Frame>
            <Frame
                name="handle-resize"
                gap={0}
                data-figma-define="handle-resize"
                data-figma-hidden=""
                hidden
                aria-hidden="true"
            >
                <Icon icon="handle-resize" size="xlarge" variant="outline" />
            </Frame>
            <InputPrefix
                data-figma-name="Prefix"
                data-figma-slot="Prefix"
                data-figma-hidden=""
                hidden
            >
                {iconNode('envelope', { define: true, layerName: 'Icon' })}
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
                data-figma-slot="Suffix"
                data-figma-hidden=""
                hidden
            >
                {iconNode('envelope', { layerName: 'Icon' })}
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
                            data-figma-define="TextArea"
                            data-figma-instance-variant="Size=Medium, Fill Mode=Solid, State=Placeholder"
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
                        {...buttonAttributes('Size=Medium, Fill Mode=Solid, Theme Color=Primary, Content=Icon & Text, State=Normal')}
                    >
                        Generate
                    </IconTextButton>
                </Row>
                <Button
                    icon={iconNode('stop', { define: true, instanceName: 'stop-sm' })}
                    endIcon={buttonEndIcon('stop', 'stop-sm')}
                    size="medium"
                    fillMode="flat"
                    themeColor="base"
                    aria-label="Paste"
                    {...buttonAttributes('Size=Medium, Fill Mode=Flat, Theme Color=Base, Content=Icon Only, State=Normal')}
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
                data-figma-slot="Card Footer Vertical Slot"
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
                        {...buttonAttributes('Size=Medium, Fill Mode=Flat, Theme Color=Primary, Content=Icon & Text, State=Normal')}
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
                        data-figma-define="Card"
                        data-figma-instance-variant="State=Normal"
                        style={{ width: '100%' }}
                    >
                        <CardHeader
                            title="Generated With AI:"
                            subtitle="Request In Prompt"
                            data-figma-name="Card Header"
                            data-figma-define="Card Header"
                        />
                        <CardBody data-figma-name="Card Body" data-figma-define="Card Body">
                            <Column
                                name="Card Body Slot"
                                data-figma-slot="Card Body Slot"
                                gap={0}
                                style={{ width: '100%' }}
                            >
                                <p data-figma-name="Body">{responseText}</p>
                            </Column>
                        </CardBody>
                        <CardFooter data-figma-name="Card Footer" data-figma-define="Card Footer">
                            <Row
                                name="Card Footer Horizontal Slot"
                                data-figma-slot="Card Footer Horizontal Slot"
                                align="center"
                                style={{ width: '100%', justifyContent: 'space-between' }}
                            >
                                <Row name="Actions Left" align="center" gap={8}>
                                    <IconTextButton
                                        icon={iconNode('copy', { define: true })}
                                        endIcon={buttonEndIcon('copy')}
                                        size="medium"
                                        fillMode="flat"
                                        themeColor="base"
                                        {...buttonAttributes('Size=Medium, Fill Mode=Flat, Theme Color=Base, Content=Icon & Text, State=Normal')}
                                    >
                                        Copy
                                    </IconTextButton>
                                    <IconTextButton
                                        icon={iconNode('arrow-rotate-cw', { define: true })}
                                        endIcon={buttonEndIcon('arrow-rotate-cw')}
                                        size="medium"
                                        fillMode="flat"
                                        themeColor="base"
                                        {...buttonAttributes('Size=Medium, Fill Mode=Flat, Theme Color=Base, Content=Icon & Text, State=Normal')}
                                    >
                                        Retry
                                    </IconTextButton>
                                </Row>
                                <Row name="Actions Right" align="center" gap={8}>
                                    <Button
                                        icon={iconNode('thumb-up', { define: true, instanceName: 'thumb-up-outline' })}
                                        endIcon={buttonEndIcon('thumb-up', 'thumb-up-outline')}
                                        size="medium"
                                        fillMode="flat"
                                        themeColor="base"
                                        aria-label="Thumbs up"
                                        {...buttonAttributes('Size=Medium, Fill Mode=Flat, Theme Color=Base, Content=Icon Only, State=Normal')}
                                    />
                                    <Button
                                        icon={iconNode('thumb-down', { define: true })}
                                        endIcon={buttonEndIcon('thumb-down')}
                                        size="medium"
                                        fillMode="flat"
                                        themeColor="base"
                                        aria-label="Thumbs down"
                                        {...buttonAttributes('Size=Medium, Fill Mode=Flat, Theme Color=Base, Content=Icon Only, State=Normal')}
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

function panelBarItemAttributes(name: string, variant: string, define = false) {
    return {
        'data-figma-name': name,
        ...(define ? { 'data-figma-define': name } : { 'data-figma-instance': name }),
        'data-figma-instance-variant': variant,
    };
}

function hiddenPanelBarAlternatives() {
    return (
        <Frame name="PanelBar hidden alternatives" gap={0} data-figma-hidden="" hidden aria-hidden="true">
            <PanelBar data-figma-name="PanelBar Slot" data-figma-slot="PanelBar Slot">
                <PanelBarItem
                    header
                    expanded
                    text=""
                    {...hiddenAttributes}
                >
                    <PanelBarGroup data-figma-slot="PanelBar Slot" ariaHidden>
                        <PanelBarItem
                            level={1}
                            disabled
                            text="Child Item Level 1"
                            icon="folder"
                            {...panelBarItemAttributes('_Base PanelBar Child Item', 'Level=1, Mode=N/A, State=Disabled')}
                            {...hiddenAttributes}
                        />
                        <PanelBarItem
                            level={1}
                            text="Child Item Level 1"
                            icon="folder"
                            {...panelBarItemAttributes('_Base PanelBar Child Item', 'Level=1, Mode=N/A, State=Normal')}
                            {...hiddenAttributes}
                        />
                    </PanelBarGroup>
                </PanelBarItem>
                {[ 0, 1 ].map((index) => (
                    <PanelBarItem
                        key={index}
                        header
                        text="Root Item"
                        {...panelBarItemAttributes('_Base PanelBar Root Item', 'Mode=Collapsed, State=Normal')}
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
                    <PanelBar data-figma-name="PanelBar" data-figma-define="PanelBar">
                        <PanelBarItem
                            header
                            text="Root Item"
                            {...panelBarItemAttributes('_Base PanelBar Root Item', 'Mode=Collapsed, State=Normal', true)}
                        >
                            <PanelBarGroup ariaHidden />
                        </PanelBarItem>
                        <PanelBarItem
                            header
                            expanded
                            selected
                            ariaSelected
                            text="Root Item"
                            {...panelBarItemAttributes('_Base PanelBar Root Item', 'Mode=Expanded, State=Selected')}
                        >
                            <PanelBarGroup data-figma-name="PanelBar Slot" data-figma-slot="PanelBar Slot">
                                <PanelBarItem
                                    level={0}
                                    expanded
                                    text="Child Item"
                                    icon="folder"
                                    {...panelBarItemAttributes('_Base PanelBar Child Item', 'Level=0, Mode=Expanded, State=Normal', true)}
                                >
                                    <PanelBarGroup ariaHidden />
                                </PanelBarItem>
                                <PanelBarItem
                                    level={0}
                                    expanded
                                    text="Child Item"
                                    {...panelBarItemAttributes('_Base PanelBar Child Item', 'Level=0, Mode=Expanded, State=Normal')}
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
