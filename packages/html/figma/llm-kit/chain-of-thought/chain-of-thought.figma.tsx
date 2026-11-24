import type { ReactNode } from 'react';
import { ActionButtons } from '../../../src/action-buttons';
import { Avatar } from '../../../src/avatar';
import { Button } from '../../../src/button';
import { Card, CardBody, CardFooter, CardHeader } from '../../../src/card';
import { Chip } from '../../../src/chip';
import { AgentStep, ChainOfThought, Reasoning, ToolCall } from '../../../src/agent-response';
import { Thought } from '../../../src/agent-response/thought.spec';
import { Icon } from '../../../src/icon';
import { MessageBox } from '../../../src/message-box';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';
import './chain-of-thought.css';

const runningText = 'I’m considering the best approach to the problem...';
const componentSearch = 'Found 12 components matching "button". Reviewing variants — identified 3 candidates with primary intent. Selecting the highest-confidence match based on size, label, and hierarchy context.';
const documentationResult = 'Retrieved design system documentation for Button components. Found usage guidelines, spacing specs, and variant definitions across 3 libraries.';
const thoughtOne = "I'll design a resource component system for an AI chat — covering different resource types, states, and variants. Let me read the relevant skills first.";
const thoughtTwo = "I'll gather local design system context, then create a comprehensive resource component system.";

const hiddenAttributes = {
    'data-figma-hidden': '',
    'aria-hidden': true as const
};

function HiddenChipAction({ defineAvatar = false }: { defineAvatar?: boolean }) {
    return (
        <span data-figma-name="Actions" data-figma-bool="Show Actions">
            <Icon
                icon="x-circle"
                size="small"
                data-figma-name="Close Icon"
                data-figma-bool="Show Close Icon"
                data-figma-swap="Close Icon"
            />
            <Avatar
                type="image"
                data-figma-name="_Base Avatar"
                {...(defineAvatar ? { 'data-figma-define': '_Base Avatar' } : { 'data-figma-instance': '_Base Avatar' })}
                {...hiddenAttributes}
            >
                <Icon
                    icon="user"
                    size="small"
                    variant="outline"
                    data-figma-name="user"
                    data-figma-instance="user"
                    data-figma-instance-variant="Style=Outline"
                />
            </Avatar>
        </span>
    );
}

function ChipHost({ text, defineSource = false }: { text: string; defineSource?: boolean }) {
    return (
        <div
            data-figma-name="Chip"
            data-figma-sizing="hug,hug"
            {...(defineSource ? { 'data-figma-define': 'Chip' } : { 'data-figma-instance': 'Chip' })}
            style={{ display: 'inline-flex' }}
        >
            <Chip
                data-figma-name="_Base Chip"
                data-figma-sizing="hug,hug"
                {...(defineSource ? { 'data-figma-define': '_Base Chip' } : { 'data-figma-instance': '_Base Chip' })}
                icon="globe"
                size="small"
                fillMode="solid"
                themeColor="base"
                rounded="full"
                showAvatar={false}
                selected={false}
                actions={<HiddenChipAction defineAvatar={defineSource} />}
            >
                <span className="k-chip-label" data-figma-name="Label" data-figma-text="Text">{text}</span>
            </Chip>
        </div>
    );
}

function linkChip(key: string, text = 'some-link.com', defineSource = false) {
    return <ChipHost key={key} text={text} defineSource={defineSource} />;
}

function ThoughtRow({
    icon,
    label,
    completed = false,
    hidden = false,
    children
}: {
    icon: string;
    label: string;
    completed?: boolean;
    hidden?: boolean;
    children?: ReactNode;
}) {
    return (
        <Thought
            data-figma-name="Agent Step"
            icon={icon}
            label={label}
            completed={completed}
            {...(hidden ? hiddenAttributes : {})}
        >
            {children}
        </Thought>
    );
}

function RunningThoughts({
    defineSource = false,
    includeBaseTail = false
}: {
    defineSource?: boolean;
    includeBaseTail?: boolean;
}) {
    return (
        <>
            <ThoughtRow icon="search" label="Searched for components" completed />
            <ThoughtRow icon="binoculars" label={componentSearch} completed />
            <ThoughtRow icon="search" label="Searching for related work...">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {Array.from({ length: 5 }, (_, index) =>
                        linkChip(`running-link-${index}`, 'some-link.com', defineSource && index === 0)
                    )}
                </div>
            </ThoughtRow>
            {includeBaseTail && (
                <>
                    <ThoughtRow icon="search" label="Searched for related work" completed hidden />
                    <ThoughtRow icon="book-open" label={documentationResult} completed hidden>
                        {linkChip('running-hidden-summary', 'some-link.com +2')}
                    </ThoughtRow>
                </>
            )}
        </>
    );
}

function CompletedThoughts({ defineSource = false }: { defineSource?: boolean }) {
    return (
        <>
            <ThoughtRow icon="search" label="Searched for components" completed />
            <ThoughtRow icon="binoculars" label={componentSearch} completed />
            <ThoughtRow icon="search" label="Searching for related work..." hidden>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {Array.from({ length: 5 }, (_, index) => linkChip(`completed-hidden-link-${index}`))}
                </div>
            </ThoughtRow>
            <ThoughtRow icon="search" label="Searched for related work" completed />
            <ThoughtRow icon="book-open" label={documentationResult} completed>
                {linkChip('completed-link', 'some-link.com +2', defineSource)}
            </ThoughtRow>
        </>
    );
}

function HiddenAgentThough() {
    return (
        <div data-figma-name="Agent Though" {...hiddenAttributes}>
            <div data-figma-name="Icon Col" {...hiddenAttributes}>
                <Icon icon="search" size="small" className="k-agent-step-icon" data-figma-name="search" />
                <div
                    data-figma-name="progress bar"
                    data-figma-fill="--kendo-color-border"
                    style={{ width: 2, height: 17, background: 'var(--kendo-color-border)' }}
                />
            </div>
            <div data-figma-name="Label (& Other Content)">
                <div data-figma-name="Label">{thoughtOne}</div>
                <div data-figma-name="Label">{thoughtTwo}</div>
            </div>
        </div>
    );
}

function PublicVariant({
    agentState,
    state
}: {
    agentState: 'Running' | 'Completed';
    state: 'Default' | 'Hover' | 'Focus' | 'Expanded';
}) {
    const completed = agentState === 'Completed';
    const expanded = state === 'Expanded';
    const content = completed
        ? <CompletedThoughts />
        : <RunningThoughts />;
    const hiddenBaseContent = completed
        ? <CompletedThoughts />
        : <RunningThoughts />;

    return (
        <Example label={`${agentState} / ${state}`}>
            <div
                data-figma-component="Chain of Though"
                data-figma-variant={`Agent state=${agentState}, State=${state}`}
                style={{ width: expanded ? 581.5 : undefined }}
            >
                <ChainOfThought
                    data-figma-name="_Base Agent Step Head"
                    data-figma-instance="_Base Agent Step Head"
                    icon="brain"
                    label={completed ? 'Worked' : 'Thinking through request'}
                    secondaryLabel={completed ? 'for 4m 18s' : runningText}
                    expandable
                    completed={completed}
                    expanded={expanded}
                    hover={state === 'Hover'}
                    focus={state === 'Focus'}
                    style={{ width: expanded ? 581.5 : undefined }}
                >
                    {expanded && (
                        <>
                            {content}
                            <HiddenAgentThough />
                        </>
                    )}
                </ChainOfThought>
                {!expanded && (
                    <div
                        data-figma-name="_Base Expanded Content"
                        data-figma-component="_Base Expanded Content"
                        data-figma-instance="_Base Expanded Content"
                        data-figma-variant={`Type=Chain of Though, State=${agentState}`}
                        {...hiddenAttributes}
                    >
                        {hiddenBaseContent}
                        <HiddenAgentThough />
                    </div>
                )}
            </div>
        </Example>
    );
}

function AgentThoughReasoning() {
    return (
        <div
            data-figma-name="Agent Though"
            style={{ display: 'flex', alignItems: 'flex-start', gap: 8, width: 692, minHeight: 84 }}
        >
            <div data-figma-name="Icon Col" {...hiddenAttributes}>
                <Icon icon="search" size="small" className="k-agent-step-icon" data-figma-name="search" />
                <div
                    data-figma-name="progress bar"
                    data-figma-fill="--kendo-color-border"
                    style={{ width: 2, height: 17, background: 'var(--kendo-color-border)' }}
                />
            </div>
            <div
                data-figma-name="Label (& Other Content)"
                style={{ display: 'flex', flexDirection: 'column', gap: 6, width: 668 }}
            >
                <div className="k-agent-step-label" data-figma-name="Label">{thoughtOne}</div>
                <div className="k-agent-step-label" data-figma-name="Label">{thoughtTwo}</div>
            </div>
        </div>
    );
}

function ReasoningBase({ state }: { state: 'Running' | 'Completed' }) {
    return (
        <Example label={`Reasoning / ${state}`}>
            <Frame name="Reasoning content" style={{ width: 692 }}>
                <Reasoning
                    data-figma-name="_Base Expanded Content"
                    data-figma-component="_Base Expanded Content"
                    data-figma-variant={`Type=Reasoning, State=${state}`}
                    icon=""
                    label=""
                    expandable
                    expanded
                    completed={state === 'Completed'}
                >
                    <AgentThoughReasoning />
                </Reasoning>
            </Frame>
        </Example>
    );
}

function ChainBase({ state }: { state: 'Running' | 'Completed' }) {
    const content = state === 'Completed'
        ? <CompletedThoughts />
        : <RunningThoughts defineSource includeBaseTail />;

    return (
        <Example label={`Chain of Though / ${state}`}>
            <Frame name="Chain content" style={{ width: 692 }}>
                <ChainOfThought
                    data-figma-name="_Base Expanded Content"
                    data-figma-component="_Base Expanded Content"
                    data-figma-variant={`Type=Chain of Though, State=${state}`}
                    icon=""
                    label=""
                    expandable
                    expanded
                    completed={state === 'Completed'}
                >
                    {content}
                </ChainOfThought>
            </Frame>
        </Example>
    );
}

const parameters = `{
  "database": "analytics",
  "params": [
    "2024-01-01"
  ],
  "query": "SELECT COUNT(*) FROM users WHERE created_at >= ?"
}`;

const result = `| User ID | Name | Email | Created At |
|---------|------|-------|------------|
| 1 | John Doe | john@example.com | 2024-01-15 |
| 2 | Jane Smith | jane@example.com | 2024-01-20 |
| 3 | Bob Wilson | bob@example.com | 2024-02-01 |
| 4 | Alice Brown | alice@example.com | 2024-02-10 |
| 5 | Charlie Davis | charlie@example.com | 2024-02-15 |`;

function CodeBlock({ children }: { children: string }) {
    return (
        <pre className="k-pre">
            <code className="k-code">{children}</code>
        </pre>
    );
}

function ActionCard() {
    return (
        <Card data-figma-name="Card">
            <CardHeader title="Header" subtitle="Subheader" />
            <CardBody>
                <span>This tool will execute a query on the production database.</span>
            </CardBody>
            <CardFooter>
                <div data-figma-name="Card Footer alternatives" {...hiddenAttributes}>
                    <Button>
                        <span>Button</span>
                        <span data-figma-name="Number">1</span>
                    </Button>
                    <ActionButtons alignment="end" orientation="horizontal">
                        <Button text="Reject" fillMode="outline" />
                        <Button text="Approve" themeColor="primary" fillMode="solid" />
                    </ActionButtons>
                </div>
            </CardFooter>
        </Card>
    );
}

function ToolCallSection({
    name,
    hidden = false,
    children
}: {
    name: string;
    hidden?: boolean;
    children: ReactNode;
}) {
    return (
        <div
            data-figma-name={`${name} Section`}
            {...(hidden ? hiddenAttributes : {})}
            style={{ display: 'flex', flexDirection: 'column', minHeight: 215 }}
        >
            <div className="k-tool-call-label" data-figma-name="section-label" style={{ minHeight: 36 }}>
                {name}
            </div>
            <div data-figma-name={`Pre / ${name}`} style={{ minHeight: 179 }}>
                {children}
            </div>
        </div>
    );
}

function ToolCallContent({ completed }: { completed: boolean }) {
    return (
        <>
            <div data-figma-name="Tool Call Content" data-figma-slot="Content">
                <ToolCallSection name="Parameters">
                    <CodeBlock>{parameters}</CodeBlock>
                </ToolCallSection>
                <ToolCallSection name="Result" hidden={!completed}>
                    <CodeBlock>{result}</CodeBlock>
                </ToolCallSection>
            </div>
            <div data-figma-name="Action Card" {...hiddenAttributes}>
                <ActionCard />
            </div>
            <div data-figma-name="Message Box" {...hiddenAttributes}>
                <MessageBox data-figma-name="MessageBox" themeColor="error">
                    Connection timeout: Unable to reach database server
                </MessageBox>
                <MessageBox data-figma-name="MessageBox" themeColor="success" {...hiddenAttributes}>
                    Message Box → success message
                </MessageBox>
            </div>
        </>
    );
}

function ToolCallBase({ state }: { state: 'Running' | 'Completed' }) {
    const completed = state === 'Completed';
    return (
        <Example label={`Tool Call / ${state}`}>
            <Frame name="Tool Call content">
                <ToolCall
                    data-figma-name="_Base Expanded Content"
                    data-figma-component="_Base Expanded Content"
                    data-figma-variant={`Type=Tool Call, State=${state}`}
                    icon=""
                    label=""
                    expandable
                    expanded
                    completed={completed}
                >
                    <ToolCallContent completed={completed} />
                </ToolCall>
            </Frame>
        </Example>
    );
}

function AgentStepHeadBase() {
    return (
        <Example label="_Base Agent Step Head">
            <Frame name="_Base Agent Step Head">
                <AgentStep
                    data-figma-name="_Base Agent Step Head"
                    data-figma-component="_Base Agent Step Head"
                    data-figma-define="_Base Agent Step Head"
                    icon="info-circle"
                    label="Primary label"
                    secondaryLabel="Secondary label"
                    status="Completed"
                    statusThemeColor="success"
                    statusIcon="check-circle"
                    expandable
                    expanded={false}
                />
            </Frame>
        </Example>
    );
}

function BaseExpandedContentSet() {
    return (
        <ComponentSet name="_Base Expanded Content" layout="grid" columns={2} gap={32}>
            <ReasoningBase state="Running" />
            <ReasoningBase state="Completed" />
            <ChainBase state="Running" />
            <ChainBase state="Completed" />
            <ToolCallBase state="Running" />
            <ToolCallBase state="Completed" />
        </ComponentSet>
    );
}

export default function ChainOfThoughtFigmaPage() {
    return (
        <Page name="Chain of Thought page" gap={96}>
            <PageHeader name="Header">
                <Column name="Header text" gap={24} style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}>
                    <h1>Chain of Thought</h1>
                    <Row
                        name="Documentation"
                        data-figma-color="--kendo-color-secondary"
                        gap={8}
                        align="center"
                        style={{
                            height: 28,
                            fontSize: 20,
                            lineHeight: 1.42,
                            textTransform: 'uppercase',
                            textDecoration: 'underline',
                            color: 'var(--kendo-color-secondary)'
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
                            style={{ width: 24, height: 24 }}
                        />
                        <span data-figma-name="Label" data-figma-text="Documentation">Documentation</span>
                    </Row>
                    <p>
                        The Chain of Thought component presents the sequence of reasoning steps and actions taken to produce a response.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet name="Chain of Though" layout="grid" columns={2} gap={48}>
                {(['Running', 'Completed'] as const).map(agentState => (
                    <Column key={agentState} name={`Agent state / ${agentState}`} gap={24}>
                        {(['Default', 'Hover', 'Focus', 'Expanded'] as const).map(state => (
                            <PublicVariant key={`${agentState}-${state}`} agentState={agentState} state={state} />
                        ))}
                    </Column>
                ))}
            </ComponentSet>

            <BaseExpandedContentSet />
            <AgentStepHeadBase />
        </Page>
    );
}
