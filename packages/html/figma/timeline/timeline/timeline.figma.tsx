import { CardBody, CardHeader, CardSubtitle } from '../../../src/card';
import { Icon } from '../../../src/icon';
import {
    HorizontalTimelineEvent,
    Timeline,
    TimelineCard,
    TimelineCardTitle,
    TimelineCircle,
    TimelineDateWrap,
    TimelineEventList,
    TimelineFlag,
    TimelineFlagWrap,
    TimelineTrackItem,
    TimelineTrackWrap,
    VerticalTimelineEvent,
} from '../../../src/timeline';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import './timeline.css';

const description = 'The Timeline UI component is a visual representation of events or activities arranged in chronological order.';
const cardDescription = 'Some Quick Example Text To Build On The Card Title And Make Up The Bulk Of The Card Content.';

type DateVariant = {
    orientation: 'Horizontal' | 'Vertical';
    position: 'Right' | 'Left' | 'Top';
};

const dateVariants: DateVariant[] = [
    { orientation: 'Horizontal', position: 'Right' },
    { orientation: 'Horizontal', position: 'Left' },
    { orientation: 'Vertical', position: 'Top' },
];

type CardVariant = {
    callout: 'Right' | 'Left' | 'Top';
    state: 'Collapsed' | 'Expanded';
    reverse: boolean;
};

const cardVariants: CardVariant[] = [
    { callout: 'Right', state: 'Collapsed', reverse: true },
    { callout: 'Left', state: 'Collapsed', reverse: false },
    { callout: 'Right', state: 'Expanded', reverse: true },
    { callout: 'Left', state: 'Expanded', reverse: false },
    { callout: 'Top', state: 'Expanded', reverse: false },
];

function TimelineHeader() {
    return (
        <Column name="Header and separator" gap={32}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                gap={64}
                align="center"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Frame
                    name="Timeline schematic"
                    data-figma-fill="--kendo-color-base"
                    aria-hidden="true"
                    style={{
                        width: 496.923,
                        height: 266,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <Column name="Header text" gap={24} style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}>
                    <h1 data-figma-name="Title">Timeline</h1>
                    <Row
                        name="Documentation"
                        data-figma-name="Link"
                        data-figma-instance="Link"
                        gap={8}
                        align="center"
                        style={{
                            color: 'var(--kendo-color-secondary)',
                            fontSize: 20,
                            lineHeight: '28px',
                            textDecoration: 'underline',
                            textTransform: 'uppercase',
                        }}
                    >
                        <Icon
                            icon="hyperlink-open"
                            size="xlarge"
                            data-figma-name="hyperlink-open"
                            data-figma-instance="hyperlink-open"
                            data-figma-instance-variant="Style=Outline"
                            data-figma-swap="Instance"
                            style={{ width: 24, height: 24, flex: 'none' }}
                        />
                        <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                            DOCUMENTATION
                        </span>
                    </Row>
                    <p data-figma-name="Description">{description}</p>
                </Column>
            </PageHeader>
            <Frame
                name="Figma Separator"
                data-figma-instance="Figma Separator"
                data-figma-stroke="--kendo-color-border-alt 50%"
                data-figma-stroke-weight="2"
                data-figma-stretch=""
                style={{
                    width: '100%',
                    height: 2,
                    background: 'var(--kendo-color-border-alt)',
                    opacity: 0.5,
                }}
            />
        </Column>
    );
}

function FlagExample({ callout }: { callout: boolean }) {
    const variant = `Callout=${callout}`;

    return (
        <Example label={callout ? 'Callout' : 'No Callout'}>
            <div data-figma-component="Timeline Flag" data-figma-variant={variant}>
                <Timeline orientation="horizontal" style={{ marginBlock: 0 }}>
                    {callout
                        ? (
                            <TimelineTrackWrap>
                                <TimelineTrackItem className="k-timeline-flag-wrap" style={{ alignItems: 'flex-start' }}>
                                    <TimelineFlag
                                        content="Timeline Flag"
                                        data-figma-name="Timeline Flag"
                                        data-figma-variant={variant}
                                    />
                                </TimelineTrackItem>
                            </TimelineTrackWrap>
                        )
                        : <TimelineFlag content="Timeline Flag" data-figma-name="Timeline Flag" data-figma-variant={variant} />}
                </Timeline>
            </div>
        </Example>
    );
}

function DateExample({ orientation, position }: DateVariant) {
    const variant = `Orientation=${orientation}, Position=${position}`;
    const label = `${orientation} / Position=${position}`;

    return (
        <Example label={label}>
            <div data-figma-component="Timeline Date" data-figma-variant={variant}>
                {orientation === 'Vertical'
                    ? (
                        <Timeline orientation="vertical" alternatingMode style={{ marginBlock: 0 }}>
                            <ul>
                                <VerticalTimelineEvent date="Timeline Date" content="" />
                            </ul>
                        </Timeline>
                    )
                    : (
                        <Timeline orientation="horizontal" style={{ marginBlock: 0 }}>
                            <TimelineDateWrap date="Timeline Date" data-figma-name="Timeline Date" />
                        </Timeline>
                    )}
            </div>
        </Example>
    );
}

function CardExample({ callout, state, reverse }: CardVariant) {
    const variant = `Callout Position=${callout}, State=${state}`;
    const label = `${callout} / ${state}`;

    return (
        <Example label={label}>
            <div data-figma-component="Timeline Card" data-figma-variant={variant}>
                {callout === 'Top'
                    ? (
                        <Timeline
                            orientation="vertical"
                            collapsibleEvents
                            style={{ marginBlock: 0 }}
                        >
                            <div className="k-timeline-card">
                                <TimelineCard
                                    callout="top"
                                    ariaRole="tabpanel"
                                    ariaLabel="Timeline Date"
                                    cardTabIndex={0}
                                    ariaExpanded
                                    data-figma-name="Timeline Card"
                                >
                                    <div className="k-card-inner">
                                        <CardHeader>
                                            <TimelineCardTitle collapsible>Header</TimelineCardTitle>
                                            <CardSubtitle>Subheader</CardSubtitle>
                                        </CardHeader>
                                        <CardBody>
                                            <div className="k-card-description">{cardDescription}</div>
                                        </CardBody>
                                    </div>
                                </TimelineCard>
                            </div>
                        </Timeline>
                    )
                    : (
                        <Timeline
                            orientation="vertical"
                            collapsibleEvents
                            alternatingMode
                            style={{ marginBlock: 0 }}
                        >
                            <ul>
                                <VerticalTimelineEvent
                                    id={`timeline-card-${callout.toLowerCase()}-${state.toLowerCase()}`}
                                    date="Timeline Date"
                                    title="Header"
                                    subtitle="Subheader"
                                    content={cardDescription}
                                    collapsed={state === 'Collapsed'}
                                    reverse={reverse}
                                    showCollapseButton
                                />
                            </ul>
                        </Timeline>
                    )}
            </div>
        </Example>
    );
}

function VerticalTimelineExample() {
    return (
        <Timeline
            orientation="vertical"
            collapsibleEvents
            alternatingMode
            data-figma-component="Timeline"
            data-figma-variant="Orientation=Vertical"
            style={{ width: 870, marginBlock: 0 }}
        >
            <ul>
                <TimelineFlagWrap year="Timeline Flag" />
                <VerticalTimelineEvent
                    id="timeline-vertical-right-1"
                    date="Timeline Date"
                    title="Header"
                    subtitle="Subheader"
                    content={cardDescription}
                    collapsed
                    reverse
                    showCollapseButton
                />
                <TimelineFlagWrap year="Timeline Flag" />
                <VerticalTimelineEvent
                    id="timeline-vertical-left-2"
                    date="Timeline Date"
                    title="Header"
                    subtitle="Subheader"
                    content={cardDescription}
                    collapsed
                    showCollapseButton
                />
                <TimelineFlagWrap year="Timeline Flag" />
                <VerticalTimelineEvent
                    id="timeline-vertical-right-3"
                    date="Timeline Date"
                    title="Header"
                    subtitle="Subheader"
                    content={cardDescription}
                    collapsed
                    reverse
                    showCollapseButton
                />
            </ul>
        </Timeline>
    );
}

function HorizontalTimelineExample() {
    return (
        <Timeline
            orientation="horizontal"
            data-figma-component="Timeline"
            data-figma-variant="Orientation=Horizontal"
            style={{ width: 870, marginBlock: 0 }}
        >
            <TimelineTrackWrap>
                <TimelineTrackItem className="k-timeline-flag-wrap">
                    <TimelineFlag
                        content="Timeline Flag"
                        data-figma-name="Timeline Flag"
                        data-figma-instance="Timeline Flag"
                        data-figma-instance-variant="Callout=true"
                    />
                </TimelineTrackItem>
                <TimelineTrackItem>
                    <TimelineDateWrap date="Timeline Date" data-figma-name="Timeline Date" />
                    <TimelineCircle data-figma-name="Timeline Circle" />
                </TimelineTrackItem>
                <TimelineTrackItem className="k-timeline-flag-wrap">
                    <TimelineFlag
                        content="Timeline Flag"
                        data-figma-name="Timeline Flag"
                        data-figma-instance="Timeline Flag"
                        data-figma-instance-variant="Callout=true"
                    />
                </TimelineTrackItem>
                <TimelineTrackItem
                    focus
                    ariaSelected
                    ariaDescribedBy="timeline-horizontal-panel"
                >
                    <TimelineDateWrap
                        date="Timeline Date"
                        data-figma-name="Timeline Date"
                        data-figma-instance="Timeline Date"
                        data-figma-instance-variant="Orientation=Vertical, Position=Top"
                    />
                    <TimelineCircle data-figma-name="Timeline Circle" />
                </TimelineTrackItem>
                <TimelineTrackItem>
                    <TimelineDateWrap date="Timeline Date" data-figma-name="Timeline Date" />
                    <TimelineCircle data-figma-name="Timeline Circle" />
                </TimelineTrackItem>
            </TimelineTrackWrap>
            <TimelineEventList>
                <HorizontalTimelineEvent
                    ariaLabel="Timeline Date"
                    panelTabIndex={0}
                    title="Header"
                    subtitle="Subheader"
                    content={cardDescription}
                />
            </TimelineEventList>
        </Timeline>
    );
}

export default function TimelineFigmaPage() {
    return (
        <Page name="Timeline page" gap={96}>
            <TimelineHeader />

            <LayoutGrid name="Timeline part sets" columns={2} gap={64} align="start">
                <ComponentSet name="Timeline Flag" layout="grid" columns={2} gap={32}>
                    {[ false, true ].map(callout => (
                        <FlagExample key={String(callout)} callout={callout} />
                    ))}
                </ComponentSet>
                <ComponentSet name="Timeline Date" layout="grid" columns={3} gap={32}>
                    {dateVariants.map(variant => (
                        <DateExample key={`${variant.orientation}-${variant.position}`} {...variant} />
                    ))}
                </ComponentSet>
            </LayoutGrid>

            <ComponentSet name="Timeline Card" layout="grid" columns={2} gap={48}>
                {cardVariants.map(variant => (
                    <CardExample
                        key={`${variant.callout}-${variant.state}`}
                        {...variant}
                    />
                ))}
            </ComponentSet>

            <ComponentSet name="Timeline" layout="grid" columns={2} gap={64}>
                <Example label="Timeline / Vertical">
                    <VerticalTimelineExample />
                </Example>
                <Example label="Timeline / Horizontal">
                    <HorizontalTimelineExample />
                </Example>
            </ComponentSet>

            <Frame name="Timeline base examples" layout="row" gap={64}>
                <Example label="Timeline Track">
                    <Timeline
                        orientation="vertical"
                        alternatingMode
                        data-figma-name="Timeline"
                        style={{ width: 6, height: 320, marginBlock: 0 }}
                    />
                </Example>
                <Example label="Timeline Circle">
                    <Timeline orientation={null} style={{ width: 16, height: 16, margin: 0, padding: 0 }}>
                        <ul style={{ display: 'flex', margin: 0, padding: 0 }}>
                            <TimelineTrackItem style={{ display: 'flex', alignItems: 'center' }}>
                                <TimelineCircle data-figma-name="Timeline Circle" />
                            </TimelineTrackItem>
                        </ul>
                    </Timeline>
                </Example>
            </Frame>
        </Page>
    );
}
