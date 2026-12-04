import { classNames, stateClassNames, States } from '../misc';
import { KendoComponent } from '../_types/component';
import { SCROLLVIEW_FOLDER_NAME, SCROLLVIEW_MODULE_NAME } from './constants';

export const SCROLLVIEWPAGERITEM_CLASSNAME = 'k-link';

const states = [ States.hover, States.focus, States.selected ] as const;

export type KendoScrollViewPagerItemState = { [K in (typeof states)[number]]?: boolean };

/**
 * @ux {Pager item} Renders a native pager dot inside a k-scrollview-nav container.
 * @ux {Selected} Uses the ScrollView pager's k-primary class for the current view.
 */
export const ScrollViewPagerItem: KendoComponent<KendoScrollViewPagerItemState & React.HTMLAttributes<HTMLSpanElement>> = (
    props: KendoScrollViewPagerItemState & React.HTMLAttributes<HTMLSpanElement>
) => {
    const { hover, focus, selected, className, ...other } = props;

    return (
        <span
            className={classNames(
                SCROLLVIEWPAGERITEM_CLASSNAME,
                className,
                { 'k-primary': selected },
                stateClassNames(SCROLLVIEWPAGERITEM_CLASSNAME, { hover, focus })
            )}
            {...other}
        />
    );
};

ScrollViewPagerItem.states = states;
ScrollViewPagerItem.className = SCROLLVIEWPAGERITEM_CLASSNAME;
ScrollViewPagerItem.moduleName = SCROLLVIEW_MODULE_NAME;
ScrollViewPagerItem.folderName = SCROLLVIEW_FOLDER_NAME;

/**
 * @see https://www.w3.org/WAI/ARIA/apg/patterns/carousel/ ARIA Practices: Carousel
 */
export default ScrollViewPagerItem;
