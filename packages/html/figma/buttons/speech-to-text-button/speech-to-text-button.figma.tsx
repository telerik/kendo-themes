import { Icon } from '../../../src/icon';
import {
    renderSpeechToTextButtonExample,
    speechToTextButtonFillModes,
    speechToTextButtonPublicStates,
    speechToTextButtonSizes,
    speechToTextButtonStateGalleryStates,
} from './speech-to-text-button-examples';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const description = 'The SpeechToTextButton is a UI element that converts spoken language into text in real time.';
const documentationUrl = 'https://www.telerik.com/kendo-react-ui/components/buttons/speech-to-text-button/';

export default function SpeechToTextButtonFigmaPage() {
    return (
        <Page name="SpeechToTextButton page" gap={96}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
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
                            <h1>SpeechToTextButton</h1>
                            <a
                                data-figma-name="Link"
                                data-figma-instance="Link"
                                href={documentationUrl}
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
                            <p>{description}</p>
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        data-figma-instance="Figma Separator"
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                        }}
                    />
                </Column>
            </PageHeader>

            <ComponentSet
                name="SpeechToTextButton"
                layout="grid"
                columns={speechToTextButtonFillModes.length * speechToTextButtonPublicStates.length}
                gap={48}
                padding={32}
                style={{ columnGap: 24 }}
            >
                {speechToTextButtonSizes.map(size => (
                    <Example
                        key={size.value}
                        label={size.label}
                        layout="grid"
                        columns="subgrid"
                        gap={16}
                    >
                        <LayoutGrid
                            name={`${size.label} fill modes`}
                            columns="subgrid"
                            gap={24}
                        >
                            {speechToTextButtonFillModes.map(fillMode => (
                                <Example
                                    key={fillMode.value}
                                    label={`${size.label} / ${fillMode.label}`}
                                    layout="grid"
                                    columns="subgrid"
                                    columnSpan={speechToTextButtonPublicStates.length}
                                    gap={16}
                                >
                                    <LayoutGrid
                                        name={`${size.label} ${fillMode.label} states`}
                                        columns="subgrid"
                                        gap={24}
                                    >
                                        {speechToTextButtonPublicStates.map(state => (
                                            <Example
                                                key={state.label}
                                                label={state.label}
                                                layout="grid"
                                                columns="subgrid"
                                                columnSpan={1}
                                                style={{ justifyItems: 'start' }}
                                            >
                                                {renderSpeechToTextButtonExample(
                                                    'SpeechToTextButton',
                                                    size,
                                                    fillMode,
                                                    state.label,
                                                    state.listening,
                                                )}
                                            </Example>
                                        ))}
                                    </LayoutGrid>
                                </Example>
                            ))}
                        </LayoutGrid>
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet
                name="SpeechToTextButton states"
                layout="grid"
                columns={speechToTextButtonFillModes.length * speechToTextButtonStateGalleryStates.length}
                gap={48}
                padding={32}
                style={{ columnGap: 24 }}
            >
                {speechToTextButtonSizes.map(size => (
                    <Example
                        key={size.value}
                        label={size.label}
                        layout="grid"
                        columns="subgrid"
                        gap={16}
                    >
                        <LayoutGrid
                            name={`${size.label} state fill modes`}
                            columns="subgrid"
                            gap={24}
                        >
                            {speechToTextButtonFillModes.map(fillMode => (
                                <Example
                                    key={fillMode.value}
                                    label={`${size.label} / ${fillMode.label}`}
                                    layout="grid"
                                    columns="subgrid"
                                    columnSpan={speechToTextButtonStateGalleryStates.length}
                                    gap={16}
                                >
                                    <LayoutGrid
                                        name={`${size.label} ${fillMode.label} state variants`}
                                        columns="subgrid"
                                        gap={24}
                                    >
                                        {speechToTextButtonStateGalleryStates.map(state => (
                                            <Example
                                                key={state.label}
                                                label={state.label}
                                                layout="grid"
                                                columns="subgrid"
                                                columnSpan={1}
                                                style={{ justifyItems: 'start' }}
                                            >
                                                {renderSpeechToTextButtonExample(
                                                    'SpeechToTextButton states',
                                                    size,
                                                    fillMode,
                                                    state.label,
                                                    state.listening,
                                                )}
                                            </Example>
                                        ))}
                                    </LayoutGrid>
                                </Example>
                            ))}
                        </LayoutGrid>
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
