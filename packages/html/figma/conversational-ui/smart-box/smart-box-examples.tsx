import { Icon } from '../../../src/icon';
import { List, ListContent, ListGroupItem, ListItem, ListUl } from '../../../src/list';
import { NoData } from '../../../src/nodata';
import { SegmentedControl, SegmentedControlButton } from '../../../src/segmented-control';
import { SmartBox, SmartBoxSendButton } from '../../../src/smart-box';
import { SpeechToTextButton } from '../../../src/speech-to-text-button';

export type SmartBoxView = {
    name: string;
    placeholder: string;
    prefix: string;
    accentPrefix: boolean;
    mode: 'Search' | 'AI Assistant';
    content: 'prompt' | 'search' | 'semantic' | 'empty';
};

export const smartBoxViews: SmartBoxView[] = [
    {
        name: 'Search + AI Prompt',
        placeholder: 'Ask AI About Your Data Grid',
        prefix: 'sparkles',
        accentPrefix: true,
        mode: 'AI Assistant',
        content: 'prompt',
    },
    {
        name: 'Search',
        placeholder: 'Search',
        prefix: 'search',
        accentPrefix: false,
        mode: 'Search',
        content: 'search',
    },
    {
        name: 'Semantic Search',
        placeholder: 'Semantic Search',
        prefix: 'zoom-sparkle',
        accentPrefix: true,
        mode: 'Search',
        content: 'semantic',
    },
    {
        name: 'No Previous Prompts',
        placeholder: 'Ask AI About Your Data Grid',
        prefix: 'search',
        accentPrefix: true,
        mode: 'AI Assistant',
        content: 'empty',
    },
];

function listboxId(view: SmartBoxView) {
    return `smart-box-${view.content}-listbox`;
}

function segmentedControl(view: SmartBoxView) {
    const searchIcon = view.content === 'semantic' ? 'zoom-sparkle' : 'search';
    const searchAccent = view.content === 'semantic';
    const aiSelected = view.mode === 'AI Assistant';

    return (
        <SegmentedControl
            size="medium"
            stretched
            style={{ width: 368, marginInline: 7, marginBlockStart: 7 }}
            data-figma-name="SegmentedControl"
            data-figma-instance="SegmentedControl"
            data-figma-instance-variant="SegmentedControl=Medium"
        >
            <SegmentedControlButton
                icon={searchIcon}
                iconClassName={searchAccent ? 'k-accent-icon' : undefined}
                text="Search"
                selected={!aiSelected}
                data-figma-name="Segment"
                data-figma-instance="Segment"
                data-figma-instance-variant={`Size=Medium, Content=Icon & Text, State=${aiSelected ? 'Normal' : 'Selected'}`}
            />
            <SegmentedControlButton
                icon="sparkles"
                iconClassName={aiSelected ? 'k-accent-icon' : undefined}
                text="AI Assistant"
                selected={aiSelected}
                data-figma-name="Segment"
                data-figma-instance="Segment"
                data-figma-instance-variant={`Size=Medium, Content=Icon & Text, State=${aiSelected ? 'Selected' : 'Normal'}`}
            />
        </SegmentedControl>
    );
}

function promptContent() {
    const suggestedGroupId = 'smart-box-prompt-suggested-group';
    const historyGroupId = 'smart-box-prompt-history-group';

    return (
        <>
            <ListUl role="group" aria-labelledby={suggestedGroupId}>
                <ListGroupItem
                    id={suggestedGroupId}
                    groupIconName="lightbulb"
                    data-figma-name="List Group Item"
                    data-figma-instance="List Group Item"
                    data-figma-instance-variant="Size=Medium"
                >
                    Suggested Prompts
                </ListGroupItem>
                <ListItem data-figma-name="List Item" data-figma-instance="List Item" data-figma-instance-variant="Size=Medium, State=Normal">
                    Filter By Account Type
                </ListItem>
                <ListItem data-figma-name="List Item" data-figma-instance="List Item" data-figma-instance-variant="Size=Medium, State=Normal">
                    Show Only Failed Transactions
                </ListItem>
                <ListItem data-figma-name="List Item" data-figma-instance="List Item" data-figma-instance-variant="Size=Medium, State=Normal">
                    Hide Currency Column
                </ListItem>
                <ListItem data-figma-name="List Item" data-figma-instance="List Item" data-figma-instance-variant="Size=Medium, State=Normal">
                    Sort By Customer Name Ascending
                </ListItem>
            </ListUl>
            <ListUl role="group" aria-labelledby={historyGroupId} style={{ marginTop: 13 }}>
                <ListGroupItem
                    id={historyGroupId}
                    groupIconName="clock-arrow-rotate"
                    data-figma-name="List Group Item"
                    data-figma-instance="List Group Item"
                    data-figma-instance-variant="Size=Medium"
                >
                    Previously Asked
                </ListGroupItem>
                <ListItem
                    description="03:07"
                    data-figma-name="List Item"
                    data-figma-instance="List Item"
                    data-figma-instance-variant="Size=Medium, State=Normal"
                >
                    Sort By Amount Descending
                </ListItem>
            </ListUl>
        </>
    );
}

function searchContent(selected: 'Search' | 'Semantic Search') {
    const historyGroupId = `smart-box-${selected.toLowerCase().replace(' ', '-')}-history-group`;

    return (
        <>
            <ListUl role="group" aria-label="Search modes">
                <ListItem
                    iconName={selected === 'Search' ? 'check' : undefined}
                    iconClassName="k-smart-box-check-icon"
                    description="Looks For Exact Word Matches Across Your Data"
                    data-figma-name="List Item"
                    data-figma-instance="List Item"
                    data-figma-instance-variant="Size=Medium, State=Normal"
                >
                    Search
                </ListItem>
                <ListItem
                    iconName={selected === 'Semantic Search' ? 'check' : undefined}
                    iconClassName="k-smart-box-check-icon"
                    description="Understands Context To Surface The Most Relevant Results"
                    data-figma-name="List Item"
                    data-figma-instance="List Item"
                    data-figma-instance-variant="Size=Medium, State=Normal"
                >
                    Semantic Search
                </ListItem>
            </ListUl>
            <ListUl role="group" aria-labelledby={historyGroupId} style={{ marginTop: 13 }}>
                <ListGroupItem
                    id={historyGroupId}
                    groupIconName="clock-arrow-rotate"
                    data-figma-name="List Group Item"
                    data-figma-instance="List Group Item"
                    data-figma-instance-variant="Size=Medium"
                >
                    Previously Searched
                </ListGroupItem>
                <ListItem data-figma-name="List Item" data-figma-instance="List Item" data-figma-instance-variant="Size=Medium, State=Normal">
                    Sort By Amount Descending
                </ListItem>
            </ListUl>
        </>
    );
}

function popupContent(view: SmartBoxView) {
    const id = listboxId(view);

    if (view.content === 'empty') {
        return (
            <>
                {segmentedControl(view)}
                <List
                    id={id}
                    size="medium"
                    data-figma-name="List"
                    data-figma-instance="List"
                    data-figma-instance-variant="Size=Medium"
                    style={{ width: 382, marginTop: 2 }}
                    noData={(
                        <NoData className="k-smart-box-no-data">
                            <Icon
                                icon="file-clock"
                                size="xxxlarge"
                                aria-hidden="true"
                                data-figma-name="file-clock"
                                data-figma-instance="file-clock"
                                style={{ width: 64, height: 64 }}
                            />
                            <span data-figma-name="No Previous prompts" data-figma-text="Text">
                                No Previous prompts
                            </span>
                        </NoData>
                    )}
                />
            </>
        );
    }

    const options = view.content === 'prompt'
        ? promptContent()
        : searchContent(view.content === 'semantic' ? 'Semantic Search' : 'Search');

    return (
        <>
            {segmentedControl(view)}
            <List
                size="medium"
                data-figma-name="List"
                data-figma-instance="List"
                data-figma-instance-variant="Size=Medium"
                style={{ width: 382, marginTop: 2 }}
            >
                <ListContent grouping listboxId={id} aria-label="Suggestions">
                    {options}
                </ListContent>
            </List>
        </>
    );
}

export function renderSmartBox(view: SmartBoxView) {
    const id = listboxId(view);

    return (
        <SmartBox
            size="medium"
            fillMode="solid"
            separators={false}
            opened
            placeholder={view.placeholder}
            inputAriaLabel="AI-powered search"
            inputAriaControls={id}
            inputAriaAutocomplete="list"
            prefix={(
                <Icon
                    icon={view.prefix}
                    className={view.accentPrefix ? 'k-accent-icon' : undefined}
                    aria-hidden="true"
                    data-figma-name={view.prefix}
                    data-figma-instance={view.prefix}
                    data-figma-instance-variant="Style=Outline"
                />
            )}
            suffix={view.content === 'prompt' ? (
                <>
                    <SpeechToTextButton
                        size="small"
                        fillMode="flat"
                        data-figma-name="SpeechToTextButton"
                        data-figma-instance="SpeechToTextButton"
                        data-figma-instance-variant="Size=Small, Fill Mode=Flat, State=Normal"
                    />
                    <SmartBoxSendButton
                        size="small"
                        fillMode="solid"
                        themeColor="base"
                        disabled
                        data-figma-name="Button"
                        data-figma-instance="Button"
                        data-figma-instance-variant="Size=Small, Fill Mode=Solid, Theme Color=Base, Content=Icon Only, State=Disabled"
                    />
                </>
            ) : undefined}
            popup={popupContent(view)}
            style={{ width: 400 }}
            data-figma-component="SmartBox"
            data-figma-variant={`View=${view.name}`}
            data-figma-name="Input"
            data-figma-instance="Input"
            data-figma-instance-variant="Size=Medium, Fill Mode=Solid, State=Placeholder"
        />
    );
}
