import { Column, ComponentSet, Example, LayoutGrid, Page, PageHeader } from '../../shared/layout';
import {
    DatePickerExample,
    datePickerFillModes,
    datePickerSizes,
    datePickerStates,
} from './date-picker-examples';
import './date-picker.css';

export default function DatePickerPage() {
    return (
        <Page name="DatePicker page" padding={64} gap={64}>
            <PageHeader name="DatePicker header" gap={48}>
                <Column name="Header text" gap={24} style={{ maxWidth: 1050 }}>
                    <h1>DatePicker</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/dateinputs/datepicker">
                        Documentation
                    </a>
                    <p>
                        DatePickers facilitate easy date selection and editing, allowing users to
                        input dates either directly into the field or through a calendar popup.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet name="DatePicker" layout="column" gap={48} padding={32}>
                {datePickerSizes.map((size) => (
                    <Column key={size.value} name={`${size.name} size`} gap={32}>
                        <h2>{size.name}</h2>
                        <LayoutGrid name={`${size.name} fill modes`} columns={3} gap={48} align="start">
                            {datePickerFillModes.map((fillMode) => (
                                <Column key={fillMode.value} name={`${fillMode.name} fill mode`} gap={24}>
                                    <h3>{fillMode.name}</h3>
                                    <LayoutGrid
                                        name={`${size.name} ${fillMode.name} closed states`}
                                        columns={2}
                                        gap={24}
                                        align="start"
                                    >
                                        {datePickerStates.filter((state) => state.name !== 'Expanded').map((state) => (
                                            <Example key={state.name} label={state.name}>
                                                <DatePickerExample size={size} fillMode={fillMode} state={state} />
                                            </Example>
                                        ))}
                                    </LayoutGrid>
                                    {datePickerStates.filter((state) => state.name === 'Expanded').map((state) => (
                                        <Example key={state.name} label={state.name}>
                                            <DatePickerExample size={size} fillMode={fillMode} state={state} />
                                        </Example>
                                    ))}
                                </Column>
                            ))}
                        </LayoutGrid>
                    </Column>
                ))}
            </ComponentSet>
        </Page>
    );
}
