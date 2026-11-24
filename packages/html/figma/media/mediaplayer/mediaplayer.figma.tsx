import type { CSSProperties } from 'react';
import { Button } from '../../../src/button';
import { DropdownList } from '../../../src/dropdownlist';
import { Icon } from '../../../src/icon';
import { ListView, ListViewItem } from '../../../src/listview';
import { MediaPlayer } from '../../../src/mediaplayer';
import { SliderNormal } from '../../../src/slider';
import { Suggestion } from '../../../src/suggestion';
import { ToolbarItem } from '../../../src/toolbar';
import { Column, ComponentSet, Example, Page, PageHeader, Row } from '../../shared/layout';

type PlayerVariant = {
    action: 'Play' | 'Pause' | 'Playlist';
    state: 'Normal' | 'Hover' | 'N/A';
};

type ListItemState = 'Normal' | 'Hover' | 'Focus' | 'Selected';

const mediaVariants: PlayerVariant[] = [
    { action: 'Play', state: 'Normal' },
    { action: 'Pause', state: 'Normal' },
    { action: 'Play', state: 'Hover' },
    { action: 'Pause', state: 'Hover' },
    { action: 'Playlist', state: 'N/A' },
];

const listViewStates: ListItemState[] = [ 'Normal', 'Hover', 'Focus', 'Selected' ];
const suggestionStates = [ 'Normal', 'Hover' ] as const;

const buttonVariant = (content: 'Icon Only' | 'Icon & Text', size: 'Small' | 'Medium', fillMode: 'Flat' | 'Solid') =>
    `Size=${size}, Fill Mode=${fillMode}, Theme Color=Base, Content=${content}, State=Normal`;

function MediaArtworkPlaceholder() {
    return (
        <div
            data-figma-name="Main Video"
            aria-hidden="true"
            style={{ position: 'absolute', inset: 0 }}
        >
            <div
                data-figma-name="Artwork Placeholder"
                aria-hidden="true"
                style={{ position: 'absolute', inset: 0, background: 'var(--kendo-color-base-subtle)' }}
            />
            <div
                style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    width: 64,
                    height: 64,
                    transform: 'translate(-50%, -50%)',
                    display: 'grid',
                    placeItems: 'center',
                }}
            >
                <Icon
                    icon="video-external"
                    size="xxxlarge"
                    data-figma-name="video-external"
                    data-figma-instance="video-external"
                    data-figma-instance-variant="Style=Outline"
                    data-figma-swap="Instance"
                />
            </div>
        </div>
    );
}

function ThumbnailPlaceholder({ name = 'Visual Placeholder' }: { name?: string }) {
    return (
        <div
            data-figma-name={name}
            aria-hidden="true"
            style={{ width: 100, height: 56, flex: 'none', background: 'var(--kendo-color-base-subtle)' }}
        />
    );
}

function SuggestionContent({ state }: { state: 'Normal' | 'Hover' }) {
    const hidden = state === 'Normal';

    return (
        <div
            data-figma-name="Content"
            style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}
        >
            <div
                data-figma-name="Artwork Placeholder"
                aria-hidden="true"
                style={{ position: 'absolute', inset: 0, background: 'var(--kendo-color-base-subtle)' }}
            />
            <div
                data-figma-name="Suggestion Link"
                data-figma-bool="Show Suggestion Details"
                data-figma-hidden={hidden ? '' : undefined}
                style={{
                    position: 'absolute',
                    inset: '8px 8px auto',
                    color: 'var(--kendo-color-app-surface)',
                }}
            >
                <div data-figma-name="Suggestion Title" data-figma-text="Title">Suggestion Title</div>
                <div data-figma-name="Suggestion Author" data-figma-text="Author">Suggestion Author · Views</div>
            </div>
            <span
                data-figma-name="Duration"
                data-figma-text="Duration"
                data-figma-hidden={hidden ? '' : undefined}
                style={{
                    position: 'absolute',
                    right: 8,
                    bottom: 8,
                    color: 'var(--kendo-color-app-surface)',
                }}
            >
                0:00
            </span>
        </div>
    );
}

function SuggestionLink({
    state,
    instance = false,
}: {
    state: 'Normal' | 'Hover';
    instance?: boolean;
}) {
    return (
        <Suggestion
            data-figma-name="Suggestion Link"
            data-figma-component={instance ? undefined : 'Suggestion Link'}
            data-figma-variant={instance ? undefined : `State=${state}`}
            data-figma-instance={instance ? 'Suggestion Link' : undefined}
            data-figma-instance-variant={instance ? `State=${state}` : undefined}
            hover={state === 'Hover'}
            aria-label="Suggestion Title"
            style={{ position: 'relative', display: 'block', width: 150, height: 88, padding: 0 }}
        >
            <SuggestionContent state={state} />
        </Suggestion>
    );
}

function listItemStateProps(state: ListItemState) {
    return {
        focus: state === 'Focus',
        selected: state === 'Selected',
        className: state === 'Hover' ? 'k-hover' : undefined,
    };
}

function ListItemContent() {
    return (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <ThumbnailPlaceholder />
            <div data-figma-name="Label" data-figma-text="Text" style={{ width: 110 }}>Label</div>
        </div>
    );
}

function PlaylistListItem({ state, index }: { state: ListItemState; index: number }) {
    return (
        <ListViewItem
            {...listItemStateProps(state)}
            data-figma-name="ListView Item"
            data-figma-instance="ListView Item"
            data-figma-instance-variant={`State=${state}`}
            itemRole="option"
            ariaSetSize={16}
            ariaPosInSet={index + 1}
            tabIndex={index === 0 ? 0 : -1}
            style={{ width: 250 }}
        >
            <ListItemContent />
        </ListViewItem>
    );
}

function PlaylistSidebar() {
    const states: ListItemState[] = [
        'Normal', 'Hover', 'Selected', 'Focus',
        'Normal', 'Normal', 'Normal', 'Normal',
        'Normal', 'Normal', 'Normal', 'Normal',
        'Normal', 'Normal', 'Normal', 'Normal',
    ];

    return (
        <ListView
            data-figma-name="Listview Content"
            selectable
            contentAriaLabel="Playlist"
            style={{ width: 266, height: 360, overflow: 'hidden' }}
        >
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                    width: 266,
                    height: 360,
                    padding: 8,
                    overflow: 'hidden',
                    boxSizing: 'border-box',
                }}
            >
                {states.map((state, index) => (
                    <PlaylistListItem key={`playlist-item-${index}`} state={state} index={index} />
                ))}
            </div>
        </ListView>
    );
}

function InstanceButton({
    icon,
    label,
    size = 'medium',
    fillMode = 'flat',
    rounded,
    style,
}: {
    icon: string;
    label: string;
    size?: 'small' | 'medium';
    fillMode?: 'flat' | 'solid';
    rounded?: 'full';
    style?: CSSProperties;
}) {
    const content = label ? 'Icon & Text' : 'Icon Only';
    const variant = buttonVariant(
        content,
        size === 'small' ? 'Small' : 'Medium',
        fillMode === 'flat' ? 'Flat' : 'Solid'
    );

    return (
        <Button
            size={size}
            fillMode={fillMode}
            themeColor="base"
            rounded={rounded}
            icon={icon}
            text={label || undefined}
            style={style}
            aria-label={label || icon}
            data-figma-name="Button"
            data-figma-instance="Button"
            data-figma-instance-variant={variant}
        />
    );
}

function PauseOverlay({ hidden, wide }: { hidden: boolean; wide: boolean }) {
    return (
        <div
            data-figma-name="Pause Overlay"
            data-figma-bool="Show Pause Overlay"
            data-figma-hidden={hidden ? '' : undefined}
            style={{
                position: 'absolute',
                left: wide ? 0 : 13,
                top: 182,
                width: wide ? 558 : 532,
                height: 178,
                visibility: hidden ? 'hidden' : 'visible',
                background: 'var(--kendo-color-inverse)',
                color: 'var(--kendo-color-app-surface)',
                overflow: 'hidden',
            }}
        >
            <div data-figma-name="Suggestions" style={{ position: 'absolute', inset: '12px 12px auto', height: 154 }}>
                <div
                    data-figma-name="Related Title"
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 36, padding: '0 4px' }}
                >
                    <span data-figma-name="Title" data-figma-text="Title">More Videos</span>
                    <InstanceButton icon="x" label="" size="small" />
                </div>
                <div
                    data-figma-name="Suggestions"
                    style={{ display: 'flex', gap: 8, height: 90, overflow: 'hidden' }}
                >
                    <SuggestionLink state="Normal" instance />
                    <SuggestionLink state="Normal" instance />
                    <SuggestionLink state="Normal" instance />
                </div>
            </div>
            <div
                data-figma-name="Buttons"
                style={{ position: 'absolute', left: 12, right: 12, top: 83, display: 'flex', justifyContent: 'space-between' }}
            >
                <InstanceButton icon="chevron-left" label="" fillMode="solid" rounded="full" />
                <InstanceButton icon="chevron-right" label="" fillMode="solid" rounded="full" />
            </div>
        </div>
    );
}

function PlayerTop({ hidden }: { hidden: boolean }) {
    return (
        <div
            data-figma-name="Top"
            data-figma-bool="Show Player Top"
            data-figma-hidden={hidden ? '' : undefined}
            style={{
                position: 'absolute',
                inset: '0 0 auto',
                height: 58,
                zIndex: 3,
                visibility: hidden ? 'hidden' : 'visible',
                color: 'var(--kendo-color-app-surface)',
            }}
        >
            <span
                data-figma-name="Title Text"
                data-figma-text="Title"
                style={{ position: 'absolute', left: 8, top: 36 }}
            >
                Title Text
            </span>
            <div style={{ position: 'absolute', right: 8, top: 0, display: 'flex' }}>
                <InstanceButton icon="clock" label="Watch Later" style={{ width: 100, height: 58 }} />
                <InstanceButton icon="share" label="Share" style={{ width: 100, height: 58 }} />
            </div>
        </div>
    );
}

function mediaToolbarItems(action: PlayerVariant['action']) {
    const paused = action !== 'Play';
    const variant = buttonVariant('Icon Only', 'Medium', 'Flat');

    return [
        <Button
            key="play"
            size="medium"
            fillMode="flat"
            themeColor="base"
            icon={paused ? 'pause' : 'play'}
            className="k-play-button"
            aria-label={paused ? 'Pause' : 'Play'}
            aria-pressed={paused ? 'true' : 'false'}
            data-figma-name="Button"
            data-figma-instance="Button"
            data-figma-instance-variant={variant}
        />,
        <ToolbarItem key="current-time" className="k-mediaplayer-currenttime-wrap" data-figma-name="Current Time">
            <span className="k-mediaplayer-currenttime">00:18</span> / <span className="k-mediaplayer-duration">00:55</span>
        </ToolbarItem>,
        <div key="spacer" className="k-spacer" />,
        <Button
            key="volume"
            size="medium"
            fillMode="flat"
            themeColor="base"
            icon="volume-up"
            className="k-volume-button"
            aria-label="Mute"
            aria-pressed="false"
            data-figma-name="Button"
            data-figma-instance="Button"
            data-figma-instance-variant={variant}
        />,
        <ToolbarItem key="volume-wrap" className="k-mediaplayer-volume-wrap" data-figma-name="Volume">
            <SliderNormal
                className="k-mediaplayer-volume"
                data-figma-name="Volume Slider"
                data-figma-instance="Slider"
                data-figma-instance-variant="Type=Basic, Orientation=Horizontal"
                showButtons={false}
                showTicks={false}
            />
        </ToolbarItem>,
        <DropdownList
            key="video-quality"
            value="360p"
            size="small"
            aria-label="Video quality"
            style={{ width: 92 }}
        />,
        <Button
            key="fullscreen"
            size="medium"
            fillMode="flat"
            themeColor="base"
            icon="fullscreen"
            className="k-fullscreen-button"
            aria-label="Full screen"
            aria-pressed="false"
            data-figma-name="Button"
            data-figma-instance="Button"
            data-figma-instance-variant={variant}
        />,
    ];
}

function MediaPlayerVariant({ action, state }: PlayerVariant) {
    const isPlaylist = action === 'Playlist';
    const playerAction = isPlaylist ? 'Pause' : action;
    const showPauseOverlay = playerAction === 'Pause';
    const keepHiddenOverlay = action === 'Play' && state === 'Hover';
    const showTop = state === 'Hover' || playerAction === 'Pause';

    return (
        <div
            data-figma-component="MediaPlayer"
            data-figma-variant={`Action=${action}, State=${state}`}
            data-figma-name="MediaPlayer"
            style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'stretch',
                width: isPlaylist ? 824 : 558,
                height: 360,
            }}
        >
            <MediaPlayer
                data-figma-name="MediaPlayer"
                title="Media Player Titlebar"
                toolbarItems={mediaToolbarItems(playerAction)}
                style={{ position: 'relative', flex: 'none', width: 558, height: 360 }}
            >
                <MediaArtworkPlaceholder />
                <PlayerTop hidden={!showTop} />
                {(showPauseOverlay || keepHiddenOverlay) && (
                    <PauseOverlay hidden={!showPauseOverlay} wide={state === 'Hover' || isPlaylist} />
                )}
            </MediaPlayer>
            {isPlaylist && <PlaylistSidebar />}
        </div>
    );
}

function ListItemExample({ state }: { state: ListItemState }) {
    return (
        <ListView selectable contentAriaLabel="Playlist">
            <ListViewItem
                {...listItemStateProps(state)}
                data-figma-component="ListView Item"
                data-figma-variant={`State=${state}`}
                data-figma-name="ListView Item"
                itemRole="option"
                tabIndex={state === 'Focus' ? 0 : -1}
                style={{ width: 250 }}
            >
                <ListItemContent />
            </ListViewItem>
        </ListView>
    );
}

export default function MediaPlayerFigmaPage() {
    const playerRows = [
        mediaVariants.slice(0, 2),
        mediaVariants.slice(2, 4),
        mediaVariants.slice(4),
    ];

    return (
        <Page gap={64}>
            <Column gap={32}>
                <PageHeader
                    name="Figma Header"
                    gap={64}
                    align="flex-start"
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <div
                        data-figma-name="components-mediaplayer-schematic"
                        aria-hidden="true"
                        style={{
                            width: 496.923,
                            height: 266,
                            flex: 'none',
                            borderRadius: 24,
                            background: 'var(--kendo-color-base)',
                        }}
                    />
                    <Column name="Header Text" gap={24} style={{ maxWidth: 720 }}>
                        <h1 data-figma-name="Title">MediaPlayer</h1>
                        <Row
                            name="Documentation"
                            gap={8}
                            align="center"
                            style={{
                                height: 28,
                                color: 'var(--kendo-color-secondary)',
                                fontSize: 20,
                                lineHeight: '28px',
                                textTransform: 'uppercase',
                                textDecoration: 'underline',
                            }}
                        >
                            <Icon
                                icon="hyperlink-open"
                                data-figma-name="Icon"
                                style={{ width: 24, height: 24, flex: 'none' }}
                            />
                            <span data-figma-name="Label" style={{ textDecoration: 'underline' }}>Documentation</span>
                        </Row>
                        <p data-figma-name="Description">
                            The MediaPlayer component is used to play embedded video files from static sources or to stream online videos on the page where it is played.
                        </p>
                    </Column>
                </PageHeader>
                <div
                    data-figma-name="Figma Separator"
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

            <ComponentSet name="MediaPlayer">
                <Column gap={32}>
                    {playerRows.map((row, rowIndex) => (
                        <Row key={`player-row-${rowIndex}`} gap={32} align="flex-start">
                            {row.map(({ action, state }) => (
                                <Example key={`${action}-${state}`} label={`${action} / ${state}`}>
                                    <MediaPlayerVariant action={action} state={state} />
                                </Example>
                            ))}
                        </Row>
                    ))}
                </Column>
            </ComponentSet>

            <ComponentSet name="ListView Item">
                <Row gap={32} align="flex-start">
                    {listViewStates.map(state => (
                        <Example key={state} label={state}>
                            <ListItemExample state={state} />
                        </Example>
                    ))}
                </Row>
            </ComponentSet>

            <ComponentSet name="Suggestion Link">
                <Row gap={32} align="flex-start">
                    {suggestionStates.map(state => (
                        <Example key={state} label={state}>
                            <SuggestionLink state={state} />
                        </Example>
                    ))}
                </Row>
            </ComponentSet>
        </Page>
    );
}
