import { classNames, stateClassNames, States, Size, optionClassNames } from '../misc';
import { ActionButtons } from '../action-buttons';
import { Button } from '../button';
import { ButtonGroup } from '../button-group';
import { ColorGradient } from '../colorgradient';
import { ColorPalette } from '../colorpalette';
import { ColorPreview } from '../color-preview';
import { PALETTEPRESETS } from '../colorpalette/colorpalette-presets';

import { KendoComponent } from '../_types/component';
import { COLOREDITOR_FOLDER_NAME, COLOREDITOR_MODULE_NAME } from './constants';
const COLOREDITOR_CLASSNAME = 'k-coloreditor';

const states = [
    States.focus
];

const options = {
    size: [ Size.undefined, Size.small, Size.medium, Size.large ],
};

export type KendoColorEditorOptions = {
    size?: (typeof options.size)[number] | null;
};

export type KendoColorEditorProps = KendoColorEditorOptions & {
    view?: 'gradient' | 'palette';
    color?: string;
    currentColor?: string;
    focusView?: boolean;
    dir?: 'ltr' | 'rtl';
    group?: boolean;
    palette?: Array<string> | any;
    actionButtons?: boolean;
    canvasOrientation?: 'horizontal' | 'vertical';
};

export type KendoColorEditorState = { [K in (typeof states)[number]]?: boolean };

const defaultOptions = {
    view: 'gradient',
    palette: PALETTEPRESETS.office,
    actionButtons: true,
    canvasOrientation: 'horizontal'
} as const;

/**
 * @aria {role="textbox"} The focusable wrapper should be considered a textbox with a submittable value.
 * @aria {aria-label|aria-labelledby} The component needs an accessible name including the currently selected value.
 * @aria {tabindex="0"} The element must be focusable.
 * @aria {aria-invalid="true"} Rendered only when the selected value is not valid against the current validation rules.
 * @aria {aria-disabled="true"} Rendered only when the FlatColorPicker is disabled.
 * @aria {role="none"} The inner ColorGradient must have its role removed.
 * @aria {tabindex="-1"} The inner ColorGradient must be removed from the page tab sequence.
 * @ux {Tabbed views} Switches between a gradient picker and a palette picker via tabs.
 * @ux {Hex and RGBA inputs} Text inputs allow direct entry of hex codes and RGBA channel values.
 * @ux {Opacity slider} A slider controls the alpha channel of the selected color.
 * @ux {Recent colors} Displays a row of recently used colors for quick reuse.
 */
export const ColorEditor: KendoComponent<KendoColorEditorProps & KendoColorEditorState & React.HTMLAttributes<HTMLDivElement>> = (
    props: KendoColorEditorProps &
        KendoColorEditorState &
        React.HTMLAttributes<HTMLDivElement>
) => {
    const {
        size,
        view = defaultOptions.view,
        palette = defaultOptions.palette,
        color,
        currentColor,
        focus,
        focusView,
        dir,
        group,
        actionButtons = defaultOptions.actionButtons,
        canvasOrientation = defaultOptions.canvasOrientation,
        ...other
    } = props;

    return (
        <div
            {...other}
            role="textbox"
            aria-label="Color editor"
            tabIndex={0}
            className={classNames(
                props.className,
                'k-flatcolorpicker',
                COLOREDITOR_CLASSNAME,
                optionClassNames(COLOREDITOR_CLASSNAME, { size }),
                stateClassNames(COLOREDITOR_CLASSNAME, { focus }),
            )} dir={dir}>
            <div className="k-coloreditor-header k-hstack">
                <div className="k-coloreditor-header-actions k-hstack">
                    { group &&
                        <ButtonGroup fillMode="flat">
                            <Button className="k-group-start" size={size} fillMode="flat" icon="droplet-slider" selected={ view === 'gradient' } aria-label="Color gradient view"></Button>
                            <Button className="k-group-end" size={size} fillMode="flat" icon="palette" selected={ view === 'palette' } aria-label="Color palette view"></Button>
                        </ButtonGroup>
                    }
                </div>
                <div className="k-spacer"></div>
                <div className="k-coloreditor-header-actions k-hstack">
                    <Button fillMode="flat" icon="droplet-slash" size={size} aria-label="Reset color"></Button>
                    <div className="k-coloreditor-preview k-vstack">
                        <ColorPreview className="k-coloreditor-preview-color" color={color} />
                        <ColorPreview className="k-coloreditor-current-color" color={currentColor} />
                    </div>
                </div>
            </div>
            <div className="k-coloreditor-views k-vstack">
                { view === 'gradient' ? <ColorGradient focus={focusView} size={size} canvasOrientation={canvasOrientation} role="none" tabIndex={-1} /> : <ColorPalette palette={palette} size={size} /> }
            </div>
            {actionButtons && <ActionButtons className="k-coloreditor-footer" alignment="start" >
                <Button themeColor="primary" size={size} className="k-coloreditor-apply">Apply</Button>
                <Button className="k-coloreditor-cancel" size={size}>Cancel</Button>
            </ActionButtons>}
        </div>
    );
};

ColorEditor.states = states;
ColorEditor.options = options;
ColorEditor.className = COLOREDITOR_CLASSNAME;
ColorEditor.defaultOptions = defaultOptions;
ColorEditor.moduleName = COLOREDITOR_MODULE_NAME;
ColorEditor.folderName = COLOREDITOR_FOLDER_NAME;

/**
 * @keyboard {Enter} Activates the internal ColorEditor navigation.
 * @keyboard {Escape} When an internal element is focused, returns focus to the wrapper element and deactivates the internal navigation.
 * @keyboard {Tab} Navigates to the next focusable element on the page. When the internal navigation is active, navigates to the next focusable element in the ColorEditor. If the focus is on the last element, focuses the first focusable item in the component.
 * @keyboard {Shift + Tab} Navigates to the previous focusable element on the page. When the internal navigation is active, navigates to the previous focusable element in the ColorEditor. If the focus is on the first element, focuses the last focusable item in the component.
 */

export default ColorEditor;
