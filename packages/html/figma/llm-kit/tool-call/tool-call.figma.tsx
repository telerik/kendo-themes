import { ActionButtons } from '../../../src/action-buttons';
import { Button } from '../../../src/button';
import { Card, CardBody } from '../../../src/card';
import { Chip } from '../../../src/chip';
import { Icon } from '../../../src/icon';
import { MessageBox } from '../../../src/message-box';
import { ChainOfThought, Reasoning, ToolCall } from '../../../src/agent-response';
import Thought from '../../../src/agent-response/thought.spec';
import type { ReactNode } from 'react';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';
import './tool-call.css';

type AgentState = 'Running' | 'Completed' | 'Awaiting Approval' | 'Error';
type PublicState = 'Default' | 'Hover' | 'Focus' | 'Expanded';
type BaseType = 'Reasoning' | 'Chain of Though' | 'Tool Call';
type BaseState = 'Running' | 'Completed';

type PublicVariant = {
    agentState: AgentState;
    state: PublicState;
};

const publicVariantRows: PublicVariant[][] = [
    [
        { agentState: 'Running', state: 'Default' },
        { agentState: 'Completed', state: 'Default' },
    ],
    [
        { agentState: 'Running', state: 'Hover' },
        { agentState: 'Completed', state: 'Hover' },
    ],
    [
        { agentState: 'Running', state: 'Focus' },
        { agentState: 'Completed', state: 'Focus' },
    ],
    [
        { agentState: 'Running', state: 'Expanded' },
        { agentState: 'Completed', state: 'Expanded' },
    ],
    [
        { agentState: 'Awaiting Approval', state: 'Expanded' },
        { agentState: 'Error', state: 'Expanded' },
    ],
];

const PARAMETERS = `{
  "database": "analytics",
  "params": [
    "2024-01-01"
  ],
  "query": "SELECT COUNT(*) FROM users WHERE created_at >= ?"
}`;

const RESULT = `| User ID | Name | Email | Created At |
|---------|------|-------|------------|
| 1 | John Doe | john@example.com | 2024-01-15 |
| 2 | Jane Smith | jane@example.com | 2024-01-20 |
| 3 | Bob Wilson | bob@example.com | 2024-02-01 |
| 4 | Alice Brown | alice@example.com | 2024-02-10 |
| 5 | Charlie Davis | charlie@example.com | 2024-02-15 |`;

const REASONING_TEXT = [
    "I'll design a resource component system for an AI chat — covering different resource types, states, and variants. Let me read the relevant skills first.",
    "I'll gather local design system context, then create a comprehensive resource component system.",
];

const COMPONENT_MATCH_TEXT = 'Found 12 components matching "button". Reviewing variants — identified 3 candidates with primary intent. Selecting the highest-confidence match based on size, label, and hierarchy context.';
const DOCUMENTATION_TEXT = 'Retrieved design system documentation for Button components. Found usage guidelines, spacing specs, and variant definitions across 3 libraries.';

function ContentSlot({
    children,
    instanceVariant,
}: {
    children: ReactNode;
    instanceVariant?: string;
}) {
    return (
        <div
            data-figma-name={instanceVariant ? '_Base Expanded Content' : 'Content'}
            data-figma-instance={instanceVariant ? '_Base Expanded Content' : undefined}
            data-figma-instance-variant={instanceVariant}
            data-figma-slot-inside="Content"
            style={{ display: 'flex', flexDirection: 'column', gap: 'inherit', position: 'relative' }}
        >
            {children}
        </div>
    );
}

function ParametersSection() {
    return (
        <div data-figma-name="Parameters Section">
            <div className="k-tool-call-label" data-figma-name="Parameters">Parameters</div>
            <pre className="k-pre" data-figma-name="Parameters">
                <code className="k-code" data-figma-name="Code">{PARAMETERS}</code>
            </pre>
        </div>
    );
}

function ResultSection({ hidden }: { hidden: boolean }) {
    return (
        <div
            data-figma-name="Result Section"
            data-figma-hidden={hidden ? '' : undefined}
            aria-hidden={hidden ? 'true' : undefined}
        >
            <div className="k-tool-call-label" data-figma-name="Result">Result</div>
            <pre className="k-pre" data-figma-name="Result">
                <code className="k-code" data-figma-name="Code">{RESULT}</code>
            </pre>
        </div>
    );
}

function ApprovalCard({ hidden }: { hidden: boolean }) {
    return (
        <Card
            data-figma-name="Action Card"
            data-figma-instance="Card"
            data-figma-instance-variant="State=Normal"
            data-figma-hidden={hidden ? '' : undefined}
            aria-hidden={hidden ? 'true' : undefined}
        >
            <CardBody data-figma-name="Card Body">
                <p data-figma-name="Body">This tool will execute a query on the production database.</p>
                <ActionButtons alignment="end" className="k-card-actions" data-figma-name="Card Footer">
                    <Button
                        data-figma-name="Reject"
                        data-figma-instance="Button"
                        data-figma-instance-variant="Size=Medium, Fill Mode=Flat, Theme Color=Primary, Content=Icon & Text, State=Normal"
                        size="medium"
                        text="Reject"
                        fillMode="flat"
                        themeColor="primary"
                    />
                    <Button
                        data-figma-name="Approve"
                        data-figma-instance="Button"
                        data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Theme Color=Primary, Content=Icon & Text, State=Normal"
                        size="medium"
                        text="Approve"
                        fillMode="solid"
                        themeColor="primary"
                    />
                </ActionButtons>
            </CardBody>
        </Card>
    );
}

function StatusMessage({
    themeColor,
    hidden,
}: {
    themeColor: 'error' | 'success';
    hidden: boolean;
}) {
    const text = themeColor === 'error'
        ? 'Connection timeout: Unable to reach database server'
        : 'Message Box → success message';

    return (
        <MessageBox
            data-figma-name="MessageBox"
            data-figma-instance="MessageBox"
            data-figma-instance-variant={`Theme Color=${themeColor === 'error' ? 'Error' : 'Success'}`}
            data-figma-hidden={hidden ? '' : undefined}
            aria-hidden={hidden ? 'true' : undefined}
            themeColor={themeColor}
        >
            {text}
        </MessageBox>
    );
}

function ToolCallContent({
    agentState,
    instanceVariant,
}: {
    agentState: AgentState;
    instanceVariant?: string;
}) {
    const showResult = agentState === 'Completed';
    const showCard = agentState === 'Awaiting Approval';
    const showError = agentState === 'Error';
    return (
        <ContentSlot instanceVariant={instanceVariant}>
            <ParametersSection />
            <ResultSection hidden={!showResult} />
            <ApprovalCard hidden={!showCard} />
            <div
                data-figma-name="Message Box"
                data-figma-hidden={!showError ? '' : undefined}
                aria-hidden={!showError ? 'true' : undefined}
            >
                <StatusMessage themeColor="error" hidden={!showError} />
                <StatusMessage themeColor="success" hidden />
            </div>
        </ContentSlot>
    );
}

function thoughtLinks() {
    return (
        <div className="k-d-flex k-flex-wrap k-gap-1" style={{ width: 620 }}>
            {Array.from({ length: 5 }, (_, index) => (
                <Chip
                    key={index}
                    text="some-link.com"
                    icon="globe"
                    size="small"
                    fillMode="solid"
                    themeColor="base"
                    rounded="full"
                />
            ))}
        </div>
    );
}

function chainOfThoughtContent(completed: boolean) {
    return completed
        ? (
            <>
                <Thought icon="search" label="Searched for components" completed />
                <Thought icon="binoculars" label={COMPONENT_MATCH_TEXT} completed />
                <Thought
                    icon="search"
                    label="Searching for related work..."
                    data-figma-hidden=""
                    aria-hidden="true"
                >
                    {thoughtLinks()}
                </Thought>
                <Thought icon="search" label="Searched for related work" completed />
                <Thought icon="book-open" label={DOCUMENTATION_TEXT} completed>
                    <Chip text="some-link.com +2" icon="globe" size="small" fillMode="solid" themeColor="base" rounded="full" />
                </Thought>
            </>
        )
        : (
            <>
                <Thought icon="search" label="Searched for components" completed />
                <Thought icon="binoculars" label={COMPONENT_MATCH_TEXT} completed />
                <Thought icon="search" label="Searching for related work...">{thoughtLinks()}</Thought>
                <Thought
                    icon="search"
                    label="Searched for related work"
                    completed
                    data-figma-hidden=""
                    aria-hidden="true"
                />
                <Thought
                    icon="book-open"
                    label="Retrieved design system documentation for Button components."
                    completed
                    data-figma-hidden=""
                    aria-hidden="true"
                >
                    <Chip text="some-link.com +2" icon="globe" size="small" fillMode="solid" themeColor="base" rounded="full" />
                </Thought>
            </>
        );
}

function BaseExpandedContent({ type, state }: { type: BaseType; state: BaseState }) {
    const completed = state === 'Completed';

    return (
        <Example label={`${type} / ${state}`}>
            {type === 'Reasoning' && (
                <Reasoning
                    data-figma-component="_Base Expanded Content"
                    data-figma-variant={`Type=${type}, State=${state}`}
                    style={{ width: 692 }}
                    completed={completed}
                    expandable
                    expanded
                >
                    <ContentSlot>
                        <span data-figma-name="Label">{REASONING_TEXT[0]}</span>
                        <span data-figma-name="Label">{REASONING_TEXT[1]}</span>
                    </ContentSlot>
                </Reasoning>
            )}
            {type === 'Chain of Though' && (
                <ChainOfThought
                    data-figma-component="_Base Expanded Content"
                    data-figma-variant={`Type=${type}, State=${state}`}
                    style={{ width: 692 }}
                    icon={undefined}
                    completed={completed}
                    expandable
                    expanded
                >
                    <ContentSlot>
                        {chainOfThoughtContent(completed)}
                    </ContentSlot>
                </ChainOfThought>
            )}
            {type === 'Tool Call' && (
                <ToolCall
                    data-figma-component="_Base Expanded Content"
                    data-figma-variant={`Type=${type}, State=${state}`}
                    label="tool_name"
                    completed={completed}
                    expandable
                    expanded
                >
                    <ToolCallContent agentState={state} />
                </ToolCall>
            )}
        </Example>
    );
}

function BaseAgentStepHead() {
    return (
        <Example label="_Base Agent Step Head">
            <ToolCall
                data-figma-name="_Base Agent Step Head"
                data-figma-instance="_Base Agent Step Head"
                style={{ width: 556 }}
                icon="info-circle"
                label="Primary label"
                secondaryLabel="Secondary label"
                linesAdded={3}
                linesRemoved={1}
                status="Completed"
                statusThemeColor="success"
                statusIcon="check-circle"
                expandable
            />
        </Example>
    );
}

function PublicToolCallExample({ variant }: { variant: PublicVariant }) {
    const expanded = variant.state === 'Expanded';
    const completed = variant.agentState === 'Completed';
    const status = variant.agentState === 'Completed'
        ? { text: 'Completed', theme: 'success' as const, icon: 'check-circle' }
        : variant.agentState === 'Awaiting Approval'
            ? { text: 'Awaiting Approval', theme: 'warning' as const, icon: 'clock' }
            : variant.agentState === 'Error'
                ? { text: 'Error', theme: 'error' as const, icon: 'x-circle' }
                : null;
    const variantName = `Agent state=${variant.agentState}, State=${variant.state}`;

    return (
        <Example label={variantName}>
            <ToolCall
                data-figma-component="Tool Call"
                data-figma-variant={variantName}
                data-figma-name="Tool Call"
                icon="wrench"
                label="tool_name"
                secondaryLabel={completed ? 'src/utils/formatDate.ts · 120ms' : undefined}
                status={status?.text}
                statusThemeColor={status?.theme}
                statusIcon={status?.icon}
                completed={completed}
                expandable
                expanded={expanded}
                hover={variant.state === 'Hover'}
                focus={variant.state === 'Focus'}
            >
                {expanded ? (
                    <ToolCallContent
                        agentState={variant.agentState}
                        instanceVariant={`Type=Tool Call, State=${variant.agentState === 'Awaiting Approval' ? 'Running' : variant.agentState === 'Error' ? 'Completed' : variant.agentState}`}
                    />
                ) : undefined}
            </ToolCall>
            {!expanded && (
                <ChainOfThought
                    data-figma-hidden=""
                    aria-hidden="true"
                    icon={undefined}
                    expandable
                    expanded
                >
                    <ContentSlot instanceVariant="Type=Chain of Though, State=Running">
                        {chainOfThoughtContent(false)}
                    </ContentSlot>
                </ChainOfThought>
            )}
        </Example>
    );
}

export default function ToolCallFigma() {
    return (
        <Page name="Tool Call page" gap={96}>
            <PageHeader name="Header" gap={64}>
                <Column name="Header text" gap={24}>
                    <h1>Tool Call</h1>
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
                    <p>The Tool Call component displays an AI-initiated tool action, including its status, inputs, and results.</p>
                </Column>
            </PageHeader>

            <ComponentSet name="Tool Call" layout="column" gap={32}>
                {publicVariantRows.map((variants, index) => (
                    <Row key={index} name={`Public variants row ${index + 1}`} gap={64}>
                        {variants.map((variant) => (
                            <PublicToolCallExample
                                key={`${variant.agentState}-${variant.state}`}
                                variant={variant}
                            />
                        ))}
                    </Row>
                ))}
            </ComponentSet>

            <Frame name="Private base examples" gap={32}>
                <BaseAgentStepHead />
                <ComponentSet name="_Base Expanded Content" layout="grid" columns={2} gap={32}>
                    <BaseExpandedContent type="Reasoning" state="Running" />
                    <BaseExpandedContent type="Reasoning" state="Completed" />
                    <BaseExpandedContent type="Chain of Though" state="Running" />
                    <BaseExpandedContent type="Chain of Though" state="Completed" />
                    <BaseExpandedContent type="Tool Call" state="Running" />
                    <BaseExpandedContent type="Tool Call" state="Completed" />
                </ComponentSet>
            </Frame>
        </Page>
    );
}
