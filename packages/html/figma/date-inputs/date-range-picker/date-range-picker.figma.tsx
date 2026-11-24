import { DateRangePicker } from '../../../src/daterangepicker';
import { Column, ComponentSet, Example, LayoutGrid, Page, PageHeader } from '../../shared/layout';
import {
    DateRangeCalendarExample,
    DateRangePickerInputExample,
    dateRangePickerFillModes,
    dateRangePickerInputStates,
    dateRangePickerSizes,
    dateRangePickerViews,
} from './date-range-picker-examples';
import './date-range-picker.css';

type DateRangePickerState = 'Normal' | 'Expanded';

function DateRangePickerExample({ state }: { state: DateRangePickerState }) {
    const expanded = state === 'Expanded';

    return (
        <div
            data-figma-name="DateRangePicker"
            data-figma-component="DateRangePicker"
            data-figma-variant={`State=${state}`}
            style={{ display: 'inline-block', width: 'max-content', verticalAlign: 'top' }}
        >
            <DateRangePicker
                data-figma-name="DateRangePicker"
                style={{ width: 404 }}
                valueFirst={expanded ? '1/26/2021' : 'Month/Day/Year'}
                valueSecond="Month/Day/Year"
                opened={expanded}
            />
        </div>
    );
}

export default function DateRangePickerPage() {
    return (
        <Page name="DateRangePicker page" padding={64} gap={64}>
            <PageHeader name="DateRangePicker header" gap={48}>
                <Column name="Header text" gap={24} style={{ maxWidth: 1050 }}>
                    <h1>DateRangePicker</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/dateinputs/daterangepicker">
                        Documentation
                    </a>
                    <p>
                        The DateRangePicker is a UI component that lets users select a date range either through
                        a calendar view or by manual input.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet name="DateRangePicker Input" layout="column" gap={48} padding={32}>
                {dateRangePickerSizes.map((size) => (
                    <Column key={size.name} name={`${size.name} size`} gap={32}>
                        <h2>{size.name}</h2>
                        <LayoutGrid name={`${size.name} fill modes`} columns={3} gap={48} align="start">
                            {dateRangePickerFillModes.map((fillMode) => (
                                <Column key={fillMode.name} name={`${fillMode.name} fill mode`} gap={24}>
                                    <h3>{fillMode.name}</h3>
                                    <LayoutGrid
                                        name={`${size.name} ${fillMode.name} states`}
                                        columns={2}
                                        gap={24}
                                        align="start"
                                    >
                                        {dateRangePickerInputStates.map((state) => (
                                            <Example key={state.name} label={state.name}>
                                                <DateRangePickerInputExample
                                                    size={size}
                                                    fillMode={fillMode}
                                                    state={state}
                                                />
                                            </Example>
                                        ))}
                                    </LayoutGrid>
                                </Column>
                            ))}
                        </LayoutGrid>
                    </Column>
                ))}
            </ComponentSet>

            <ComponentSet name="DateRangePicker View" layout="grid" columns={2} gap={48} padding={32}>
                {dateRangePickerViews.map((view) => (
                    <Example key={view} label={view}>
                        <DateRangeCalendarExample view={view} />
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet name="DateRangePicker" layout="grid" columns={2} gap={48} padding={32}>
                {([ 'Normal', 'Expanded' ] as const).map((state) => (
                    <Example key={state} label={state}>
                        <DateRangePickerExample state={state} />
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
