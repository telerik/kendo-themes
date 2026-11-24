import { classNames, stateClassNames, States } from '../misc';
import { Icon } from '../icon';
import { KendoComponent } from '../_types/component';
import { SCROLLVIEW_FOLDER_NAME, SCROLLVIEW_MODULE_NAME } from './constants';

export const SCROLLVIEWNAVIGATIONARROW_CLASSNAME = 'k-scrollview-prev';

const states = [ States.hover ] as const;
const options = { direction: [ 'previous', 'next' ] as const };
const defaultOptions = { direction: 'previous', rtl: false } as const;

export type KendoScrollViewNavigationArrowProps = {
    direction?: (typeof options.direction)[number];
    rtl?: boolean;
};

export type KendoScrollViewNavigationArrowState = { [K in (typeof states)[number]]?: boolean };

/**
 * @aria {role="button"} Identifies the native navigation control.
 * @aria {aria-label} Names the Previous or Next action.
 * @aria {aria-controls} Points to the controlled views container when supplied.
 * @ux {Navigation arrow} Renders within a positioned ScrollView or neutral host.
 */
export const ScrollViewNavigationArrow: KendoComponent<KendoScrollViewNavigationArrowProps & KendoScrollViewNavigationArrowState & React.HTMLAttributes<HTMLSpanElement>> = (
    props: KendoScrollViewNavigationArrowProps & KendoScrollViewNavigationArrowState & React.HTMLAttributes<HTMLSpanElement>
) => {
    const {
        direction = defaultOptions.direction,
        rtl = defaultOptions.rtl,
        hover,
        className,
        ...other
    } = props;
    const previous = direction === 'previous';
    const componentClassName = previous ? SCROLLVIEWNAVIGATIONARROW_CLASSNAME : 'k-scrollview-next';
    const icon = previous !== rtl ? 'chevron-left' : 'chevron-right';

    return (
        <span
            className={classNames(componentClassName, className, stateClassNames(componentClassName, { hover }))}
            role="button"
            aria-label={previous ? 'Previous' : 'Next'}
            {...other}
        >
            <Icon icon={icon} size="xxxlarge" />
        </span>
    );
};

ScrollViewNavigationArrow.states = states;
ScrollViewNavigationArrow.options = options;
ScrollViewNavigationArrow.defaultOptions = defaultOptions;
ScrollViewNavigationArrow.className = SCROLLVIEWNAVIGATIONARROW_CLASSNAME;
ScrollViewNavigationArrow.moduleName = SCROLLVIEW_MODULE_NAME;
ScrollViewNavigationArrow.folderName = SCROLLVIEW_FOLDER_NAME;

/**
 * @see https://www.w3.org/WAI/ARIA/apg/patterns/carousel/ ARIA Practices: Carousel
 */
export default ScrollViewNavigationArrow;
