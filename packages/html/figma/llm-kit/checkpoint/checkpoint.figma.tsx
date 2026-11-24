import { Button } from '../../../src/button';
import { Checkpoint } from '../../../src/checkpoint';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

const description = 'The Restore Checkpoint component allows users to revert a conversation and any workspace changes made by the agent to a previously saved state.';
const buttonInstanceVariant = 'Size=Extra Small, Fill Mode=Flat, Theme Color=Base, Content=Icon & Text, State=Normal';

function renderButton(text: string) {
    return (
        <Button
            data-figma-name="Button"
            data-figma-instance="Button"
            data-figma-instance-variant={buttonInstanceVariant}
            size="xsmall"
            fillMode="flat"
            themeColor="base"
            text={text}
            icon={null}
            endIcon={null}
        />
    );
}

export default function CheckpointFigmaPage() {
    return (
        <Page name="Checkpoint page" gap={96} padding={128}>
            <PageHeader name="Header" gap={64}>
                <Frame
                    name="Illustration placeholder"
                    style={{
                        width: 366.75,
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
                    <h1>Restore Checkpoint</h1>
                    <Row
                        name="Documentation"
                        gap={8}
                        align="center"
                        style={{
                            color: 'var(--kendo-color-secondary)',
                            fontSize: 20,
                            textTransform: 'uppercase',
                        }}
                    >
                        <Icon
                            icon="hyperlink-open"
                            size="small"
                            data-figma-name="hyperlink-open"
                            data-figma-instance="hyperlink-open"
                            data-figma-instance-variant="Style=Outline"
                            data-figma-swap="Instance"
                            aria-hidden="true"
                        />
                        <span data-figma-name="Documentation" data-figma-text="Documentation">
                            Documentation
                        </span>
                    </Row>
                    <p>{description}</p>
                </Column>
            </PageHeader>

            <ComponentSet name="Checkpoint" gap={48}>
                <Example label="Start Over">
                    <Frame name="Checkpoint row host" style={{ width: 324, height: 26 }}>
                        <Checkpoint
                            visible
                            data-figma-name="Checkpoint"
                            data-figma-component="Checkpoint"
                            data-figma-variant="Property 1=Start Over"
                            data-figma-component-part=".k-checkpoint"
                        >
                            {renderButton('Start Over')}
                        </Checkpoint>
                    </Frame>
                </Example>

                <Example label="Restore Checkpoint">
                    <Frame name="Checkpoint row host" style={{ width: 324, height: 26 }}>
                        <Checkpoint
                            visible
                            data-figma-name="Checkpoint"
                            data-figma-component="Checkpoint"
                            data-figma-variant="Property 1=Restore Checkpoint"
                            data-figma-component-part=".k-checkpoint"
                        >
                            {renderButton('Restore Checkpoint')}
                        </Checkpoint>
                    </Frame>
                </Example>

                <Example label="Redo">
                    <Frame name="Checkpoint row host" style={{ width: 324, height: 26 }}>
                        <Checkpoint
                            visible
                            data-figma-name="Checkpoint"
                            data-figma-component="Checkpoint"
                            data-figma-variant="Property 1=Redo"
                            data-figma-component-part=".k-checkpoint"
                        >
                            <span
                                className="k-checkpoint-stamp"
                                data-figma-name="Message Stamp"
                                data-figma-text="Message Stamp"
                            >
                                Checkpoint Restored
                            </span>
                            <span data-figma-name="separator" aria-hidden="true">·</span>
                            {renderButton('Redo')}
                        </Checkpoint>
                    </Frame>
                </Example>
            </ComponentSet>
        </Page>
    );
}
