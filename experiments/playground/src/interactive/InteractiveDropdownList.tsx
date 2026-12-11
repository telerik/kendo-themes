import { useId } from 'react';
import { DropdownList } from '@specs/dropdownlist';
import { Popup } from '@specs/popup';
import { List, ListContent, ListItem } from '@specs/list';
import { withBehavior } from '../runtime/withBehavior';
import { Floating } from '../runtime/Floating';
import { dropdownlistBehavior } from '../behaviors/dropdownlist.behavior';

export type InteractiveDropdownListProps = {
    data: string[];
    defaultValue?: string;
    'aria-label': string;
    className?: string;
};

export const InteractiveDropdownList = withBehavior<InteractiveDropdownListProps>(DropdownList, dropdownlistBehavior, {
    init: (p) => p.defaultValue !== undefined ? { value: p.defaultValue, selected: [ p.defaultValue ] } : {},
    collection: (p) => ({ keys: p.data, cols: () => 1 }),
    render: (View, { data, defaultValue: _d, ...props }, api) => {
        const id = useId().replace(/:/g, '');
        const itemId = (i: number) => `${id}-item-${i}`;
        const { state } = api;

        return (
            <>
                <View
                    {...props}
                    {...api.rootProps}
                    id={id}
                    value={state.value}
                    opened={state.opened}
                    activeDescendant={state.opened && state.focus ? itemId(state.focus.row) : undefined}
                />
                {state.opened && (
                    <Floating anchor={api.rootEl} {...api.portalProps}>
                        <Popup className="k-list-container k-dropdownlist-popup" containerRole="region" containerAriaLabel={`${props['aria-label']} options`}>
                            <List>
                                <ListContent listboxId={`${id}-listbox`} aria-label={props['aria-label']}>
                                    {data.map((d, i) => (
                                        <ListItem key={d} id={itemId(i)} data-key={d} focus={api.isFocused(i)} selected={api.isSelected(d)}>{d}</ListItem>
                                    ))}
                                </ListContent>
                            </List>
                        </Popup>
                    </Floating>
                )}
            </>
        );
    }
});
