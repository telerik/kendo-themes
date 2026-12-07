import { Button } from '../../../src/button';
import { DropdownList } from '../../../src/dropdownlist';
import { List, ListContent, ListItem } from '../../../src/list';
import { Pager } from '../../../src/pager';

export const sizes = [
    { axis: 'Medium', value: 'medium' },
    { axis: 'Small', value: 'small' },
    { axis: 'Large', value: 'large' },
] as const;

export const navPositions = [
    { axis: 'First', icon: 'caret-alt-to-left', title: 'Go to the first page' },
    { axis: 'Left', icon: 'chevron-left', title: 'Go to the previous page' },
    { axis: 'Right', icon: 'chevron-right', title: 'Go to the next page' },
    { axis: 'Last', icon: 'caret-alt-to-right', title: 'Go to the last page' },
] as const;

export const navStates = [ 'Normal', 'Hover', 'Focus', 'Disabled' ] as const;
export const pageStates = [ 'Normal', 'Hover', 'Focus', 'Selected' ] as const;
export const pageSizeStates = [ 'Normal', 'Hover', 'Focus', 'Expanded' ] as const;

type PagerSize = typeof sizes[number];
type NavigationPosition = typeof navPositions[number];
type NavigationState = typeof navStates[number];
type PageState = typeof pageStates[number];
type PageSizeState = typeof pageSizeStates[number];

export function PagerNavigationButton({
    size,
    position,
    state,
}: {
    size: PagerSize;
    position: NavigationPosition;
    state: NavigationState;
}) {
    return (
        <Button
            data-figma-component="Pager Nav Button"
            data-figma-variant={`Size=${size.axis}, Position=${position.axis}, State=${state}`}
            aria-label={position.title}
            title={position.title}
            size={size.value}
            fillMode="flat"
            icon={position.icon}
            ariaDisabled={state === 'Disabled'}
            hover={state === 'Hover'}
            focus={state === 'Focus'}
        />
    );
}

export function PageButton({ size, state }: { size: PagerSize; state: PageState }) {
    return (
        <Button
            data-figma-component="Pages"
            data-figma-variant={`Size=${size.axis}, State=${state}`}
            aria-label="Page 1"
            aria-current={state === 'Selected' ? 'page' : undefined}
            size={size.value}
            fillMode="flat"
            themeColor="primary"
            selected={state === 'Selected'}
            hover={state === 'Hover'}
            focus={state === 'Focus'}
        >
            1
        </Button>
    );
}

const pageSizeOptions = [ '5', '10', '15', '20' ];

export function PageSizeControl({ size, state }: { size: PagerSize; state: PageSizeState }) {
    const id = `pager-page-size-${size.axis.toLowerCase()}-${state.toLowerCase()}`;
    const expanded = state === 'Expanded';
    const largeExpanded = expanded && size.axis === 'Large';
    const popup = expanded ? (
        <List size={size.value}>
            <ListContent listboxId={`${id}-listbox`} aria-label="Page size options">
                {pageSizeOptions.map((option) => (
                    <ListItem
                        key={option}
                        id={`${id}-${option}`}
                        hover={option === '10'}
                    >
                        {option}
                    </ListItem>
                ))}
            </ListContent>
        </List>
    ) : undefined;

    return (
        <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <DropdownList
                data-figma-component="Page Size"
                data-figma-variant={`Size=${size.axis}, State=${state}`}
                id={id}
                aria-label="Page size"
                size={size.value}
                style={{ width: '60px' }}
                value={largeExpanded ? undefined : '5'}
                placeholder={largeExpanded ? 'Dropdown List' : undefined}
                focus={state === 'Focus' || expanded}
                hover={state === 'Hover'}
                opened={expanded}
                activeDescendant={expanded ? `${id}-10` : undefined}
                popup={popup}
            />
        </div>
    );
}

export function FullPager({ size }: { size: PagerSize }) {
    return (
        <Pager
            data-figma-component="Pager"
            data-figma-variant={`Size=${size.axis}`}
            size={size.value}
            currentPage={1}
            maxPages={6}
            itemsPerPage={5}
            refresh={false}
            info="Items 1 To 10 Of 77"
            style={{ width: '850px' }}
        />
    );
}
