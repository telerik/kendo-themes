import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';
import {
    buttonSizes,
    buttonStates,
    renderButtonExample,
    renderCollapsedSplitButton,
    renderExpandedSplitButtonControl,
    renderExpandedSplitButtonPopup,
    renderSplitExample,
    splitButtonActionSet,
    splitButtonStates,
} from './split-button-examples';
import './split-button.css';

export default function SplitButtonFigma() {
    return (
        <Page name="SplitButton page" gap={96}>
            <PageHeader name="Header" gap={64}>
                <Frame
                    name="Illustration placeholder"
                    style={{
                        width: 497,
                        height: 266,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <Column
                    name="Header text"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1>SplitButton</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/buttons/splitbutton">
                        Documentation
                    </a>
                    <p>
                        SplitButtons allow the user to either click a button to execute a default
                        action, or open a drop-down list to select a predefined option.
                    </p>
                </Column>
            </PageHeader>

            <Row name="Public component sets" gap={64} align="start">
                <ComponentSet name={splitButtonActionSet} label="Button" layout="grid" columns={3} gap={32}>
                    {buttonStates.flatMap((state) => buttonSizes.map((size) => (
                        <Example
                            key={`${size.value}-${state.value}`}
                            label={`${size.label} / ${state.label}`}
                        >
                            {renderButtonExample(size, state)}
                        </Example>
                    )))}
                </ComponentSet>

                <ComponentSet name="Split" layout="grid" columns={3} gap={32}>
                    {buttonStates.flatMap((state) => buttonSizes.map((size) => (
                        <Example
                            key={`${size.value}-${state.value}`}
                            label={`${size.label} / ${state.label}`}
                        >
                            {renderSplitExample(size, state)}
                        </Example>
                    )))}
                </ComponentSet>

                <ComponentSet name="SplitButton" layout="grid" columns={3} gap={32}>
                    {splitButtonStates.flatMap((state) => buttonSizes.map((size) => (
                        <Example
                            key={`${size.value}-${state.value}`}
                            label={`${size.label} / ${state.label}`}
                        >
                            {state.value === 'Collapsed'
                                ? renderCollapsedSplitButton(size)
                                : (
                                    <Column
                                        name="SplitButton"
                                        gap={0}
                                        data-figma-component="SplitButton"
                                        data-figma-variant={`Size=${size.label}, State=Expanded`}
                                    >
                                        {renderExpandedSplitButtonControl(size)}
                                        {renderExpandedSplitButtonPopup(size)}
                                    </Column>
                                )}
                        </Example>
                    )))}
                </ComponentSet>
            </Row>
        </Page>
    );
}
