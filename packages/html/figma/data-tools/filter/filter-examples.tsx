import type { ReactElement } from 'react';
import { Button } from '../../../src/button';
import { ButtonGroup } from '../../../src/button-group';
import { DatePicker } from '../../../src/datepicker';
import { DropdownList } from '../../../src/dropdownlist';
import { Filter, FilterItem, FilterLines, FilterToolbar } from '../../../src/filter';
import { NumericTextbox } from '../../../src/numerictextbox';
import { Textbox } from '../../../src/textbox';
import { Toolbar, ToolbarItem } from '../../../src/toolbar';

type ValueType = 'Input' | 'NumericTextbox' | 'DropDownList' | 'DatePicker';

export interface FilterExpressionData {
    type: ValueType;
    field: string;
    operator: string;
    value: string;
}

export const configurationItems: FilterExpressionData[] = [
    { type: 'Input', field: 'Name', operator: 'Is Equal To', value: 'Input Value' },
    { type: 'NumericTextbox', field: 'Price', operator: 'Is Greater Than', value: 'Text' },
    { type: 'DropDownList', field: 'Discountinued', operator: 'Is Equal To', value: 'False' },
    { type: 'DatePicker', field: 'First Ordered', operator: 'Is Before', value: '1/21/2021' },
];

const standaloneItems: FilterExpressionData[] = [
    { type: 'Input', field: 'Name', operator: 'Is EequalTto', value: 'Input Value' },
    { type: 'NumericTextbox', field: 'Price', operator: 'Is Greater Than', value: 'Text' },
    { type: 'DropDownList', field: 'Discountinued', operator: 'Is Equal To', value: 'False' },
    { type: 'DatePicker', field: 'First Ordered', operator: 'Is Before', value: '1/21/2021' },
];

const fieldWidth = 174;
const textValueWidth = 166;
const dropdownValueWidth = 174;

function FilterValue({ type, value }: Pick<FilterExpressionData, 'type' | 'value'>) {
    switch (type) {
        case 'Input':
            return <Textbox style={{ width: textValueWidth }} placeholder={value} aria-label="Value" />;
        case 'NumericTextbox':
            return <NumericTextbox style={{ width: textValueWidth }} placeholder={value} aria-label="Value" />;
        case 'DropDownList':
            return <DropdownList style={{ width: dropdownValueWidth }} value={value} aria-label="Value" />;
        case 'DatePicker':
            return <DatePicker style={{ width: textValueWidth }} value={value} aria-label="Value" />;
        default:
            throw new Error(`Unsupported Filter value type: ${type}`);
    }
}

function filterControls(item: FilterExpressionData): ReactElement[] {
    return [
        <ToolbarItem key="field" className="k-filter-field">
            <DropdownList value={item.field} style={{ width: fieldWidth }} aria-label="Field" />
        </ToolbarItem>,
        <ToolbarItem key="operator" className="k-filter-operator">
            <DropdownList value={item.operator} style={{ width: fieldWidth }} aria-label="Operator" />
        </ToolbarItem>,
        <ToolbarItem key="value" className="k-filter-value">
            <FilterValue type={item.type} value={item.value} />
        </ToolbarItem>,
        <Button key="remove" fillMode="flat" icon="x" aria-label="Remove expression" title="Remove expression" />,
    ];
}

function groupControls(): ReactElement[] {
    return [
        <ButtonGroup key="logic">
            <Button className="k-group-start" selected>And</Button>
            <Button className="k-group-end">Or</Button>
        </ButtonGroup>,
        <Button key="add-expression" icon="filter-add-expression">Add Expression</Button>,
        <Button key="add-group" icon="filter-add-group">Add Group</Button>,
        <Button key="remove-group" fillMode="flat" icon="x" aria-label="Remove group" title="Remove group" />,
    ];
}

export function FilterGroupVariant({ state }: { state: 'Normal' | 'Focus' }) {
    return (
        <Filter>
            <Toolbar
                focus={state === 'Focus'}
                data-figma-component="Filter Group"
                data-figma-variant={`State=${state}`}
            >
                {groupControls()}
            </Toolbar>
        </Filter>
    );
}

export function ConfigurationItemVariant({ item }: { item: FilterExpressionData }) {
    return (
        <Filter>
            <Toolbar
                data-figma-component="Configuration Item"
                data-figma-variant={`Type=${item.type}`}
            >
                {filterControls(item)}
            </Toolbar>
        </Filter>
    );
}

function FilterExpression({ item }: { item: FilterExpressionData }) {
    return (
        <FilterItem>
            <FilterToolbar>
                <Toolbar>
                    {filterControls(item)}
                </Toolbar>
            </FilterToolbar>
        </FilterItem>
    );
}

function FilterGroup() {
    return (
        <FilterToolbar>
            <Toolbar>
                {groupControls()}
            </Toolbar>
        </FilterToolbar>
    );
}

export function StandaloneFilterExample() {
    return (
        <Filter>
            <FilterGroup />
            <FilterLines>
                {[
                    ...standaloneItems.map((item) => (
                        <FilterExpression key={item.type} item={item} />
                    )),
                    <FilterItem key="nested-group">
                        <FilterGroup />
                        <FilterLines>
                            {standaloneItems.slice(0, 2).map((item) => (
                                <FilterExpression key={item.type} item={item} />
                            ))}
                        </FilterLines>
                    </FilterItem>,
                ]}
            </FilterLines>
        </Filter>
    );
}
