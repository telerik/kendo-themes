import { classNames, variantClassNames } from '../misc';

import { KendoComponent } from '../_types/component';
import { SKELETON_FOLDER_NAME, SKELETON_MODULE_NAME } from './constants';
export const SKELETON_CLASSNAME = `k-skeleton`;

const SKELETON_VARIANTS = ["circle", "text", "rect"] as const;

const states = [];

const options = {};

export type KendoSkeletonOptions = {
    variant?: (typeof SKELETON_VARIANTS)[number] | null;
};

export type KendoSkeletonProps = KendoSkeletonOptions & {
    /**
     * @deprecated Use `variant` instead
     */
    shape?: 'circle' | 'text' | 'rect'; // Deprecated: use variant instead
    animation?: false | 'wave' | 'pulse';
    style?: React.CSSProperties;
};

const defaultOptions = {
    variant: 'text' as const,
    shape: 'text' as const,
    animation: 'pulse' as const
};

/**
 * Skeleton component - displays placeholder loading indicators.
 *
 * @aria {aria-busy="true"} The Skeleton has no accessibility of its own, as it is only a visual indicator, and should be integrated within an element that refers to the loading state. Use `aria-busy` to illustrate that the focusable element is loading.
 * @aria {role="alert"} Can be used on the containing element to announce the loading.
 * @ux {Shape variants} Available in text, rectangle, and circle shapes to mirror real content.
 * @ux {Animation} A shimmer or pulse animation plays while content is loading.
 * @ux {Composition} Multiple skeleton elements compose a placeholder that approximates the actual layout.
 */
export const Skeleton: KendoComponent<KendoSkeletonProps & React.HTMLAttributes<HTMLSpanElement>> = (
    props: KendoSkeletonProps & React.HTMLAttributes<HTMLSpanElement>
) => {
    const {
        variant,
        shape, // Deprecated: use variant instead
        animation = defaultOptions.animation,
        ...other
    } = props;

    // Use variant if provided, otherwise fall back to shape for backward compatibility
    const effectiveVariant = `skeleton-${variant || shape || defaultOptions.variant}`;

    return (
        <span
            {...other}
            className={classNames(
                props.className,
                SKELETON_CLASSNAME,
                variantClassNames(SKELETON_CLASSNAME, effectiveVariant),
                {
                    [`k-skeleton-${animation}`]: animation,
                },
            )}
            style={props.style}>
        </span>
    );
};

Skeleton.states = states;
Skeleton.options = options;
Skeleton.variants = SKELETON_VARIANTS;
Skeleton.className = SKELETON_CLASSNAME;
Skeleton.defaultOptions = defaultOptions;
Skeleton.moduleName = SKELETON_MODULE_NAME;
Skeleton.folderName = SKELETON_FOLDER_NAME;
/**
 * @see https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html WCAG 4.1.3 Status Messages — loading states should be announced to assistive technology
 */
export default Skeleton;
