import { ActionButtons } from '../../../src/action-buttons';
import { AgentStep, ChainOfThought, Reasoning, ToolCall } from '../../../src/agent-response';
import { Thought } from '../../../src/agent-response/thought.spec';
import { Avatar } from '../../../src/avatar';
import { Badge } from '../../../src/badge';
import { Button } from '../../../src/button';
import { Card, CardBody } from '../../../src/card';
import { Chip } from '../../../src/chip';
import { Icon } from '../../../src/icon';
import { MessageBox } from '../../../src/message-box';
import { Column, ComponentSet, Example, Page, PageHeader } from '../../shared/layout';
import './reasoning.css';

const documentationUrl = 'https://www.telerik.com/kendo-react-ui/components/conversational-ui/';
const reasoningParagraphs = [
    "I'll design a resource component system for an AI chat — covering different resource types, states, and variants. Let me read the relevant skills first.",
    "I'll gather local design system context, then create a comprehensive resource component system.",
];

const toolParameters = `{
  "database": "analytics",
  "params": [
    "2024-01-01"
  ],
  "query": "SELECT COUNT(*) FROM users WHERE created_at >= ?"
}`;

const toolResult = `| User ID | Name | Email | Created At |
|---------|------|-------|------------|
| 1 | John Doe | john@example.com | 2024-01-15 |
| 2 | Jane Smith | jane@example.com | 2024-01-20 |
| 3 | Bob Wilson | bob@example.com | 2024-02-01 |
| 4 | Alice Brown | alice@example.com | 2024-02-10 |
| 5 | Charlie Davis | charlie@example.com | 2024-02-15 |`;

const expandedThoughtWidth = 470;
const expandedReasoningWidth = expandedThoughtWidth + 2;

const publicVariants = [
    { agentState: 'Running', state: 'Default', instance: '43444:54071' },
    { agentState: 'Completed', state: 'Default', instance: '43451:56174' },
    { agentState: 'Running', state: 'Hover', instance: '43451:56060' },
    { agentState: 'Completed', state: 'Hover', instance: '43451:56402' },
    { agentState: 'Running', state: 'Focus', instance: '43451:57133' },
    { agentState: 'Completed', state: 'Focus', instance: '43451:57247' },
    { agentState: 'Running', state: 'Expanded', instance: '43451:56760' },
    { agentState: 'Completed', state: 'Expanded', instance: '43451:56630' },
] as const;

const publicStateLabels = {
    Default: 'Normal',
    Hover: 'Hover',
    Focus: 'Focus',
    Expanded: 'expanded',
} as const;

const baseContentVariants = [
    { type: 'Reasoning', state: 'Running' },
    { type: 'Reasoning', state: 'Completed' },
    { type: 'Chain of Though', state: 'Running' },
    { type: 'Chain of Though', state: 'Completed' },
    { type: 'Tool Call', state: 'Running' },
    { type: 'Tool Call', state: 'Completed' },
] as const;

const avatarBranchVariants = [
    'Agent state=Running, State=Default',
    'Agent state=Completed, State=Default',
    'Agent state=Running, State=Hover',
    'Agent state=Completed, State=Hover',
    'Agent state=Running, State=Focus',
    'Agent state=Completed, State=Focus',
    'Agent state=Running, State=Expanded',
] as const;

const hiddenBadgeVariants = [
    { text: 'Completed', themeColor: 'success', icon: 'check-circle', variant: 'Size=Small, Fill Mode=Solid, Shape=Pill, Theme Color=Success' },
    { text: 'Awaiting Approval', themeColor: 'warning', icon: 'clock', variant: 'Size=Small, Fill Mode=Solid, Shape=Pill, Theme Color=Warning' },
    { text: 'Error', themeColor: 'error', icon: 'x-circle', variant: 'Size=Small, Fill Mode=Solid, Shape=Pill, Theme Color=Error' },
] as const;

const privateAvatarVariants = [
    'Type=Chain of Though, State=Running',
    'Type=Chain of Though, State=Completed',
] as const;

function ReasoningExpandedContent({ completed }: { completed: boolean }) {
    return (
        <Thought
            data-figma-name="Agent Though"
            completed={completed}
            style={{ width: expandedThoughtWidth }}
        >
            <div data-figma-name="Label (& Other Content)" className="k-d-flex k-flex-col k-gap-2">
                {reasoningParagraphs.map((text) => (
                    <span data-figma-name="Label" key={text}>{text}</span>
                ))}
            </div>
        </Thought>
    );
}

function ReasoningVariant({
    agentState,
    state,
    instance,
}: typeof publicVariants[number]) {
    const completed = agentState === 'Completed';
    const expanded = state === 'Expanded';
    const variant = `Agent state=${agentState}, State=${state}`;

    return (
        <Example label={`${agentState} / ${publicStateLabels[state]}`}>
            <Reasoning
                data-figma-component="Reasoning"
                data-figma-variant={variant}
                data-figma-instance={instance}
                label={completed ? 'Thought' : 'Thinking'}
                secondaryLabel={completed ? 'for 48s' : 'I’m considering the best approach to the problem...'}
                expandable
                completed={completed}
                expanded={expanded}
                hover={state === 'Hover'}
                focus={state === 'Focus'}
                style={expanded ? { width: expandedReasoningWidth } : undefined}
            >
                {expanded && <ReasoningExpandedContent completed={completed} />}
            </Reasoning>
        </Example>
    );
}

function HiddenAvatarChip({ text }: { text: string }) {
    return (
        <Chip
            data-figma-name="Chip"
            data-figma-variant="Size=Small, Fill Mode=Solid, Theme Color=Base, State=Normal"
            size="small"
            fillMode="solid"
            themeColor="base"
            rounded="full"
            icon="globe"
            text={text}
            actions={
                <>
                    <span data-figma-name="More Icon" data-figma-hidden="" aria-hidden="true">
                        <Icon data-figma-name="more-vertical" icon="more-vertical" size="small" />
                    </span>
                    <span data-figma-name="Close Icon" data-figma-hidden="" aria-hidden="true">
                        <Icon data-figma-name="x-circle" icon="x-circle" size="small" />
                        <Avatar
                            data-figma-name="_Base Avatar"
                            data-figma-hidden=""
                            aria-hidden="true"
                            type="image"
                        >
                            <img src="/packages/html/assets/avatar.jpg" alt="" width="16" height="16" />
                        </Avatar>
                    </span>
                </>
            }
        />
    );
}

function HiddenBadgeAlternatives({ includeSuccess }: { includeSuccess: boolean }) {
    return (
        <div data-figma-hidden="" aria-hidden="true">
            {hiddenBadgeVariants
                .filter(({ text }) => includeSuccess || text !== 'Completed')
                .map(({ text, themeColor, icon, variant }) => (
                    <Badge
                        key={text}
                        data-figma-name="Badge"
                        data-figma-variant={variant}
                        data-figma-hidden={text === 'Completed' ? undefined : ''}
                        size="small"
                        fillMode="solid"
                        rounded="full"
                        themeColor={themeColor}
                        icon={icon}
                        endIcon="star"
                    >
                        {text}
                    </Badge>
                ))}
        </div>
    );
}

function HiddenAlternatives() {
    return (
        <div data-figma-name="Hidden alternatives" data-figma-hidden="" aria-hidden="true">
            {publicVariants.map(({ agentState, state }) => {
                const variant = `Agent state=${agentState}, State=${state}`;

                return (
                    <div data-figma-name={variant} key={variant}>
                        <div data-figma-name="diffstat">
                            <span data-figma-name="lines added">+lines added</span>
                            <span data-figma-name="lines removed">-lines removed</span>
                        </div>
                        <HiddenBadgeAlternatives includeSuccess />
                    </div>
                );
            })}
            <div data-figma-name="_Base Agent Step Head">
                <HiddenBadgeAlternatives includeSuccess={false} />
            </div>
            {avatarBranchVariants.map((variant) => (
                <div data-figma-name={variant} key={variant}>
                    <div data-figma-name="Content">
                        <div
                            data-figma-name="Agent Step - running"
                            data-figma-hidden={variant === 'Agent state=Running, State=Expanded' ? '' : undefined}
                        >
                            <div data-figma-name="Label (& Other Content)">
                                <div data-figma-name="Frame 1">
                                    {Array.from({ length: 5 }, (_, index) => (
                                        <HiddenAvatarChip key={index} text="some-link.com" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
            {privateAvatarVariants.map((variant) => (
                <div data-figma-name={variant} key={variant}>
                    <div data-figma-name="Content">
                        <div data-figma-name="Agent Step - running">
                            <div data-figma-name="Label (& Other Content)">
                                <div data-figma-name="Frame 1">
                                    {Array.from({ length: 5 }, (_, index) => (
                                        <HiddenAvatarChip key={index} text="some-link.com" />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div data-figma-name="Agent Step" data-figma-hidden={variant.endsWith('Running') ? '' : undefined}>
                            <div data-figma-name="Label (& Other Content)">
                                <HiddenAvatarChip text="some-link.com +2" />
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

function RunningThoughts() {
    return (
        <>
            <Thought icon="search" label="Searched for components" completed />
            <Thought
                icon="book"
                label={'Found 12 components matching "button". Reviewing variants — identified 3 candidates with primary intent. Selecting the highest-confidence match based on size, label, and hierarchy context.'}
                completed
            />
            <Thought icon="search" label="Searching for related work...">
                <div className="k-d-flex k-flex-wrap k-gap-1" style={{ width: 620 }}>
                    {[1, 2, 3, 4, 5].map((item) => (
                        <Chip
                            key={item}
                            text="some-link.com"
                            icon="globe"
                            size="small"
                            fillMode="outline"
                            rounded="full"
                        />
                    ))}
                </div>
            </Thought>
        </>
    );
}

function CompletedThoughts() {
    return (
        <>
            <Thought icon="search" label="Searched for components" completed />
            <Thought
                icon="book"
                label={'Found 12 components matching "button". Reviewing variants — identified 3 candidates with primary intent. Selecting the highest-confidence match based on size, label, and hierarchy context.'}
                completed
            />
            <Thought icon="search" label="Searched for related work" completed />
            <Thought icon="book" label="Retrieved design system documentation for Button components." completed>
                <span>
                    Found usage guidelines, spacing specs, and variant definitions across<br />
                    3 libraries. <Chip text="some-link.com +2" icon="globe" size="small" fillMode="outline" rounded="full" />
                </span>
            </Thought>
        </>
    );
}

function HiddenToolCallContent({ includeResult }: { includeResult: boolean }) {
    return (
        <>
            {includeResult && (
                <div data-figma-name="Result Section" data-figma-hidden="" aria-hidden="true">
                    <div className="k-tool-call-label">Result</div>
                    <pre className="k-pre"><code className="k-code">{toolResult}</code></pre>
                </div>
            )}
            <div data-figma-name="Action Card" data-figma-hidden="" aria-hidden="true">
                <Card>
                    <CardBody>
                        <div>Header</div>
                        <div>Subheader</div>
                        <p>This tool will execute a query on the production database.</p>
                    </CardBody>
                    <ActionButtons alignment="end" className="k-card-actions">
                        <Button text="Reject" fillMode="outline" />
                        <Button text="Approve" themeColor="primary" fillMode="solid" />
                    </ActionButtons>
                </Card>
            </div>
            <div data-figma-name="Message Box" data-figma-hidden="" aria-hidden="true">
                <MessageBox themeColor="error">Connection timeout: Unable to reach database server</MessageBox>
                <MessageBox themeColor="success">Message Box → success message</MessageBox>
            </div>
        </>
    );
}

function ToolCallContent({ completed }: { completed: boolean }) {
    return (
        <>
            <div className="k-tool-call-label">Parameters</div>
            <pre className="k-pre"><code className="k-code">{toolParameters}</code></pre>
            {completed && (
                <>
                    <div className="k-tool-call-label">Result</div>
                    <pre className="k-pre"><code className="k-code">{toolResult}</code></pre>
                </>
            )}
            <HiddenToolCallContent includeResult={!completed} />
        </>
    );
}

function ExpandedContentVariant({ type, state }: typeof baseContentVariants[number]) {
    const completed = state === 'Completed';
    const variant = `Type=${type}, State=${state}`;

    return (
        <Example label={`${type} / ${state}`} style={type === 'Tool Call' ? { width: 692 } : undefined}>
            {type === 'Reasoning' ? (
                <Reasoning
                    data-figma-component="_Base Expanded Content"
                    data-figma-variant={variant}
                    completed={completed}
                    expanded
                    style={{ width: 692 }}
                >
                    {reasoningParagraphs.map((text) => <span key={text}>{text}</span>)}
                </Reasoning>
            ) : type === 'Chain of Though' ? (
                <ChainOfThought
                    data-figma-component="_Base Expanded Content"
                    data-figma-variant={variant}
                    label="Chain of Though"
                    completed={completed}
                    expanded
                    style={{ width: 692 }}
                >
                    {completed ? <CompletedThoughts /> : <RunningThoughts />}
                </ChainOfThought>
            ) : (
                <ToolCall
                    data-figma-component="_Base Expanded Content"
                    data-figma-variant={variant}
                    label="Tool Call"
                    completed={completed}
                    expanded
                    style={{ width: 672 }}
                >
                    <ToolCallContent completed={completed} />
                </ToolCall>
            )}
        </Example>
    );
}

export default function ReasoningFigmaPage() {
    return (
        <Page name="Reasoning page" gap={96}>
            <PageHeader name="Header">
                <Column name="Header text" gap={24} style={{ width: 1050 }}>
                    <h1>Reasoning</h1>
                    <a
                        data-figma-name="Link"
                        data-figma-instance="Link"
                        href={documentationUrl}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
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
                        <span data-figma-name="Label" data-figma-text="Documentation">
                            Documentation
                        </span>
                    </a>
                    <p>The Reasoning component displays an expandable summary of how an AI approached and generated a response.</p>
                </Column>
            </PageHeader>

            <ComponentSet name="Reasoning" layout="grid" columns={2} gap={64}>
                {(['Running', 'Completed'] as const).map((agentState) => (
                    <Column key={agentState} name={`${agentState} examples`} gap={32}>
                        {publicVariants
                            .filter((variant) => variant.agentState === agentState)
                            .map((variant) => (
                                <ReasoningVariant key={`${variant.agentState}-${variant.state}`} {...variant} />
                            ))}
                    </Column>
                ))}
            </ComponentSet>

            <ComponentSet name="_Base Expanded Content" layout="grid" columns={2} gap={64}>
                {baseContentVariants.map((variant) => (
                    <ExpandedContentVariant key={`${variant.type}-${variant.state}`} {...variant} />
                ))}
            </ComponentSet>

            <Example label="_Base Agent Step Head">
                <AgentStep
                    data-figma-name="_Base Agent Step Head"
                    data-figma-component="_Base Agent Step Head"
                    label="Primary label"
                    secondaryLabel="Secondary label"
                    status="Completed"
                    statusThemeColor="success"
                    statusIcon="star"
                    completed
                    expandable
                    style={{ width: 556 }}
                />
            </Example>
            <HiddenAlternatives />
        </Page>
    );
}
