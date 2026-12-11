import { Picker } from '@specs/input';
import { ListItem } from '@specs/list';
import { behavior, on, key, pointer, open, close, select, part } from '../runtime/define';

const PICKER = part({ Picker });
const ITEM = part({ ListItem });

/**
 * DropDownList, component layer.
 * Extracted literally from kendo-themes/packages/html/src/dropdownlist/dropdownlist.spec.tsx (@keyboard / @ux), RFC D12.
 * The spec rows carry no popup-state conditions, so none are added here.
 *
 * Not extracted: PageUp/PageDown (no `scroll` outcome), Printable Characters (typeahead), Tab (the row describes
 * an actionsheet), Filtering, Placeholder, Disabled state.
 *
 * `change` is the DSL's child -> parent intent for "the selected value changed"; it is how the filter row
 * composite learns about it, not a spec behavior.
 */
export const dropdownlistBehavior = behavior('dropdownlist', 'component', {
    rows: ITEM.selector,
    focusModel: 'activedescendant',
    focusHost: PICKER.selector,
    parts: { 'picker': PICKER, 'item': ITEM }
}, [
    // pointer
    on(pointer.click).at(ITEM).then(select('target'), close()).raise('change', { if: 'valueChanged' })
        .source({ ux: 'Selection' }),
    on(pointer.click).at(PICKER).then(open()).source({ ux: 'Popup' }),

    // keyboard
    on(key('ArrowDown')).then(select('next')).raise('change', { if: 'valueChanged' }).source({ keyboard: 'ArrowDown' }),
    on(key('ArrowUp')).then(select('prev')).raise('change', { if: 'valueChanged' }).source({ keyboard: 'ArrowUp' }),
    on(key('Home')).then(select('first')).raise('change', { if: 'valueChanged' }).source({ keyboard: 'Home' }),
    on(key('End')).then(select('last')).raise('change', { if: 'valueChanged' }).source({ keyboard: 'End' }),
    on(key('Enter')).then(open()).source({ keyboard: 'Enter' }),
    on(key('Space')).then(open()).source({ keyboard: 'Space' }),
    on(key('Alt+ArrowDown')).then(open()).source({ keyboard: 'Alt/Opt(Mac) + ArrowDown' }),
    on(key('Alt+ArrowUp')).then(close()).source({ keyboard: 'Alt/Opt(Mac) + ArrowUp or Escape' }),
    on(key('Escape')).then(close()).source({ keyboard: 'Alt/Opt(Mac) + ArrowUp or Escape' })
]);
