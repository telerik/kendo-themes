import { KendoComponent } from '../_types/component';
import { classNames } from '../misc';
import { DIAGRAM_FOLDER_NAME, DIAGRAM_MODULE_NAME } from './constants';

export const DIAGRAM_CLASSNAME = 'k-diagram';

const states = [];
const options = {};
const defaultOptions = {};

export type KendoDiagramProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'role' | 'tabIndex'> & {
    as?: never;
};

/**
 * @aria {role="graphics-document"} Identifies the Diagram as a document containing related graphical objects.
 * @aria {tabindex="0"} Makes the Diagram surface keyboard focusable.
 * @aria {aria-label|aria-labelledby} Names the Diagram for assistive technology; provide a name when the context does not already supply one.
 * @ux {Static content} Renders caller-authored content such as SVG shapes and connectors. This spec does not calculate layout or implement selection, editing, zoom, or pan.
 */
export const Diagram: KendoComponent<KendoDiagramProps> = (props: KendoDiagramProps) => {
    const {
        children,
        className,
        ...other
    } = props;

    return (
        <div
            {...other}
            className={classNames(className, DIAGRAM_CLASSNAME)}
            role="graphics-document"
            tabIndex={0}
        >
            {children}
        </div>
    );
};

Diagram.states = states;
Diagram.options = options;
Diagram.className = DIAGRAM_CLASSNAME;
Diagram.defaultOptions = defaultOptions;
Diagram.moduleName = DIAGRAM_MODULE_NAME;
Diagram.folderName = DIAGRAM_FOLDER_NAME;

/**
 * @keyboard {Tab} Moves focus to the Diagram surface.
 *
 * @see https://www.w3.org/TR/graphics-aria-1.0/#graphics-document WAI-ARIA Graphics Module — graphics-document role
 */

export default Diagram;
