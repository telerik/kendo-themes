import { classNames, nextId } from '../misc';
import { Button } from '../button';
import { ButtonGroup } from '../button-group';
import { Icon } from '../icon';

import { KendoComponent } from '../_types/component';
import { IMAGE_VIEWER_360_FOLDER_NAME, IMAGE_VIEWER_360_MODULE_NAME } from './constants';
export const IMAGE_VIEWER_360_CLASSNAME = `k-image-viewer-360`;

const states = [] as const;

const options = {};

export type KendoImageViewer360Status = 'loaded' | 'empty' | 'loading' | 'error';

export type KendoImageViewer360Props = {
    status?: KendoImageViewer360Status;
    src?: string;
    alt?: string;
    bearing?: number;
    rotated?: boolean;
    metadata?: string;
    statusTitle?: string;
    statusDescription?: string;
    fullscreen?: boolean;
    controlsHidden?: boolean;
    directionalExpanded?: boolean;
    zoomInDisabled?: boolean;
    zoomOutDisabled?: boolean;
};

export type KendoImageViewer360State = { [K in (typeof states)[number]]?: boolean };

const defaultStatusText: Record<Exclude<KendoImageViewer360Status, 'loaded'>, { title: string; description: string }> = {
    empty: {
        title: 'No 360° image available',
        description: 'There isn’t a 360° image uploaded yet',
    },
    loading: {
        title: 'Loading 360° image',
        description: 'Preparing the 360° view…',
    },
    error: {
        title: 'Something went wrong',
        description: 'The 360° image could not be loaded',
    },
};

const defaultOptions = {
    status: 'loaded',
    src: '/packages/html/assets/sofia.jpg',
    alt: '360° panorama',
    bearing: 0,
    metadata: '18 Jun 2024, 14:32 UTC−06:00 39.7421° N, 104.9915° W',
} as const;

/**
 * @aria {role="application"} The root element captures pointer and keyboard interaction for rotating and zooming the panorama.
 * @aria {aria-roledescription="360° image viewer"} Announces the purpose of the application region.
 * @aria {aria-label} Provides an accessible name for the viewer.
 * @aria {tabindex="0"} The root element is focusable so that keyboard users can rotate and zoom the panorama.
 * @aria {aria-label} Every icon-only control button has an accessible name (Download image, Enter full screen, Directional controls, Zoom in, Zoom out, Pan up/left/right/down, Reset view).
 * @aria {aria-expanded} The directional controls toggle indicates whether the directional pad is expanded.
 * @aria {aria-controls} The expanded directional controls toggle references the directional pad.
 * @aria {role="group"} The directional pad and the zoom buttons are grouped and labelled.
 * @aria {role="status"} The empty and loading messages are announced as a polite live region.
 * @aria {role="alert"} The error message is announced as an assertive live region.
 * @aria {aria-hidden="true"} The bearing value and the decorative loader are hidden from assistive technologies.
 * @aria {aria-label="Reset rotation"} The bearing reset button, shown after the panorama has been rotated, has an accessible name.
 * @ux {Rotate} Dragging the panorama rotates the view and updates the bearing indicator. Once rotated, a reset button next to the bearing restores the initial direction.
 * @ux {Zoom} The zoom buttons and the mouse wheel zoom the panorama in and out. When the minimum or maximum zoom level is reached, the zoom out or zoom in button is disabled.
 * @ux {Directional controls} The toggle reveals arrow buttons for precise adjustments and a Reset view button that restores the initial direction and zoom. Selecting the toggle again or dragging the panorama collapses them.
 * @ux {Fullscreen} The viewer expands to fill the viewport and hides its controls. A click or tap without dragging, or pressing Tab, reveals the controls; dragging the panorama keeps them hidden. Revealed controls hide again after about 2.4 seconds of inactivity unless a control has keyboard focus or is in use. In fullscreen, the full-screen button shows an exit icon; selecting it or pressing Escape exits fullscreen.
 * @ux {Status} Empty, loading, and error states show a centered message, and all controls are disabled.
 */
export const ImageViewer360: KendoComponent<KendoImageViewer360Props & KendoImageViewer360State & React.HTMLAttributes<HTMLDivElement>> = (
    props: KendoImageViewer360Props &
        KendoImageViewer360State &
        React.HTMLAttributes<HTMLDivElement>
) => {
    const {
        status = defaultOptions.status,
        src = defaultOptions.src,
        alt = defaultOptions.alt,
        bearing = defaultOptions.bearing,
        rotated,
        metadata = defaultOptions.metadata,
        statusTitle,
        statusDescription,
        fullscreen,
        controlsHidden,
        directionalExpanded,
        zoomInDisabled,
        zoomOutDisabled,
        ...other
    } = props;

    const loaded = status === 'loaded';
    const disabled = !loaded;
    const expanded = directionalExpanded && loaded;
    const padId = nextId('image-viewer-360-pan-pad');
    const statusText = loaded ? null : defaultStatusText[status];

    return (
        <div
            role="application"
            aria-roledescription="360° image viewer"
            aria-label="360° image viewer"
            tabIndex={0}
            {...other}
            className={classNames(
                props.className,
                IMAGE_VIEWER_360_CLASSNAME,
                {
                    [`${IMAGE_VIEWER_360_CLASSNAME}-fullscreen`]: fullscreen,
                    [`${IMAGE_VIEWER_360_CLASSNAME}-controls-hidden`]: controlsHidden,
                }
            )}
        >
            {loaded && (
                <div className="k-image-viewer-360-view">
                    <img src={src} alt={alt} />
                </div>
            )}

            {statusText && (
                <div className="k-image-viewer-360-status" role={status === 'error' ? 'alert' : 'status'}>
                    {status === 'loading' && <span className="k-loading-spinner" aria-hidden="true" />}
                    {status === 'empty' && (
                        <span className="k-image-viewer-360-status-icon">
                            <Icon icon="panorama" />
                        </span>
                    )}
                    {status === 'error' && (
                        <span className="k-image-viewer-360-status-icon k-image-viewer-360-status-icon-error">
                            <Icon icon="exclamation-circle" />
                        </span>
                    )}
                    <div className="k-image-viewer-360-status-content">
                        <div className="k-image-viewer-360-status-title">{statusTitle ?? statusText.title}</div>
                        <div className="k-image-viewer-360-status-description">{statusDescription ?? statusText.description}</div>
                    </div>
                </div>
            )}

            <div className="k-image-viewer-360-bearing">
                <span className="k-image-viewer-360-bearing-text" aria-hidden="true">{`${String(Math.round(bearing)).padStart(3, '0')}°`}</span>
                {rotated && loaded && (
                    <Button icon="crosshair" size="xsmall" fillMode="solid" themeColor="inverse" className="k-image-viewer-360-bearing-reset" aria-label="Reset rotation" title="Reset rotation" />
                )}
            </div>

            <div className="k-image-viewer-360-content">
                <div className="k-image-viewer-360-controls k-image-viewer-360-controls-start">
                    <Button icon="download" rounded="full" disabled={disabled} aria-label="Download image" title="Download image" />
                </div>

                <div className="k-image-viewer-360-controls k-image-viewer-360-controls-end">
                    <Button
                        icon={fullscreen ? 'corners-in' : 'corners-out'}
                        rounded="full"
                        disabled={disabled}
                        aria-label={fullscreen ? 'Exit full screen' : 'Enter full screen'}
                        title={fullscreen ? 'Exit full screen' : 'Enter full screen'}
                    />
                    <div className="k-image-viewer-360-navigation">
                        <div className="k-image-viewer-360-pan">
                            {expanded && (
                                <div className="k-image-viewer-360-pan-pad" id={padId} role="group" aria-label="Directional controls">
                                    <Button className="k-image-viewer-360-pan-up" icon="chevron-up" rounded="full" aria-label="Pan up" title="Pan up" />
                                    <Button className="k-image-viewer-360-pan-left" icon="chevron-left" rounded="full" aria-label="Pan left" title="Pan left" />
                                    <Button className="k-image-viewer-360-pan-reset" icon="crosshair" rounded="full" aria-label="Reset view" title="Reset view" />
                                    <Button className="k-image-viewer-360-pan-right" icon="chevron-right" rounded="full" aria-label="Pan right" title="Pan right" />
                                    <Button className="k-image-viewer-360-pan-down" icon="chevron-down" rounded="full" aria-label="Pan down" title="Pan down" />
                                </div>
                            )}
                            <Button
                                className="k-image-viewer-360-pan-toggle"
                                icon="corners-out"
                                rounded="full"
                                disabled={disabled}
                                selected={expanded}
                                aria-label="Directional controls"
                                title="Directional controls"
                                aria-expanded={expanded ? 'true' : 'false'}
                                {...(expanded && { 'aria-controls': padId })}
                            />
                        </div>
                        <ButtonGroup className="k-image-viewer-360-zoom" aria-label="Zoom">
                            <Button icon="plus" rounded="full" disabled={disabled || zoomInDisabled} aria-label="Zoom in" title="Zoom in" />
                            <Button icon="minus" rounded="full" disabled={disabled || zoomOutDisabled} aria-label="Zoom out" title="Zoom out" />
                        </ButtonGroup>
                    </div>
                </div>
            </div>

            {loaded && metadata && (
                <div className="k-image-viewer-360-metadata">
                    <span className="k-image-viewer-360-metadata-text">{metadata}</span>
                </div>
            )}
        </div>
    );
};

ImageViewer360.states = states;
ImageViewer360.options = options;
ImageViewer360.className = IMAGE_VIEWER_360_CLASSNAME;
ImageViewer360.defaultOptions = defaultOptions;
ImageViewer360.moduleName = IMAGE_VIEWER_360_MODULE_NAME;
ImageViewer360.folderName = IMAGE_VIEWER_360_FOLDER_NAME;

/**
 * @keyboard {Tab} Moves focus between the viewer and its control buttons.
 * @keyboard {ArrowLeft / ArrowRight} Rotates the panorama horizontally when the viewer is focused.
 * @keyboard {ArrowUp / ArrowDown} Tilts the panorama vertically when the viewer is focused.
 * @keyboard {+ / -} Zooms the panorama in and out when the viewer is focused.
 * @keyboard {Home} Resets the view to the initial direction and zoom.
 * @keyboard {Enter or Space} Activates the focused control button.
 * @keyboard {Escape} Exits full screen.
 *
 * @see https://www.w3.org/TR/wai-aria-1.2/#application WAI-ARIA `application` Role Specification
 * @see https://www.w3.org/TR/wai-aria-1.2/#aria-roledescription WAI-ARIA `aria-roledescription` Property
 * @see https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/ WAI-ARIA APG Disclosure Pattern
 */

export default ImageViewer360;
