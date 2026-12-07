import './time-duration-picker.css';
import { Column, ComponentSet, Example, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import {
    BaseTimeDurationInput,
    BaseTimeDurationPickerHeader,
    fillModes,
    sizes,
    StandalonePopup,
    states,
    TimeDurationPickerVariant,
} from './time-duration-picker-examples';

export default function TimeDurationPickerPage() {
    return (
        <Page name="TimeDurationPicker page" gap={80}>
            <PageHeader name="Header">
                <h1>TimeDurationPicker</h1>
            </PageHeader>

            <ComponentSet name="TimeDurationPicker" layout="column" gap={48}>
                {sizes.map((size) => (
                    <Column key={size} name={`Size=${size}`} gap={24}>
                        <h2>{size}</h2>
                        <LayoutGrid name={`${size} fill modes`} columns={3} gap={32}>
                            {fillModes.map((fillMode) => (
                                <Column key={fillMode} name={`${size} / ${fillMode}`} gap={16}>
                                    <h3>{fillMode}</h3>
                                    {states.map((state) => (
                                        <Example
                                            key={state}
                                            label={`${size} / ${fillMode} / ${state}`}
                                            gap={8}
                                        >
                                            <TimeDurationPickerVariant
                                                size={size}
                                                fillMode={fillMode}
                                                state={state}
                                            />
                                        </Example>
                                    ))}
                                </Column>
                            ))}
                        </LayoutGrid>
                    </Column>
                ))}
            </ComponentSet>

            <Row name="Standalone and base examples" align="start" gap={96}>
                <Column name="Standalone examples" gap={48}>
                    <Example label="PICKER">
                        <StandalonePopup />
                    </Example>
                    <Example label="_Base TimeDurationPicker Header">
                        <BaseTimeDurationPickerHeader />
                    </Example>
                </Column>

                <ComponentSet name="_Base TimeDurationInput" layout="row" gap={32}>
                    {sizes.map((size) => (
                        <Example key={size} label={size}>
                            <BaseTimeDurationInput size={size} />
                        </Example>
                    ))}
                </ComponentSet>
            </Row>
        </Page>
    );
}
