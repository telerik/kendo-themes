import { Button } from '../../../src/button';
import { Icon } from '../../../src/icon';
import { ProgressBarNormal } from '../../../src/progressbar';
import { Step, StepList, Stepper } from '../../../src/stepper';
import { Wizard, WizardStep, WizardSteps } from '../../../src/wizard';
import { Column, ComponentSet, Example, Page, PageHeader, Row } from '../../shared/layout';
import './wizard.css';

type WizardContentPosition = {
    name: 'Bottom' | 'Right' | 'Left';
    orientation: 'horizontal' | 'vertical';
    contentPosition?: 'left' | 'right';
    width: number;
    height: number;
    contentHeight: number;
};

const contentPositions: WizardContentPosition[] = [
    { name: 'Bottom', orientation: 'horizontal', width: 500, height: 320, contentHeight: 100 },
    { name: 'Right', orientation: 'vertical', contentPosition: 'right', width: 500, height: 250, contentHeight: 120 },
    { name: 'Left', orientation: 'vertical', contentPosition: 'left', width: 493, height: 250, contentHeight: 120 },
];

function wizardButton(label: string, themeColor: 'primary' | 'base') {
    const colorLabel = themeColor === 'primary' ? 'Primary' : 'Base';
    return (
        <Button
            size="medium"
            fillMode="solid"
            themeColor={themeColor}
            data-figma-name="Button"
            data-figma-instance="Button"
            data-figma-instance-variant={`Size=Medium, Fill Mode=Solid, Theme Color=${colorLabel}, Content=Text, State=Normal`}
            icon={null}
            endIcon={null}
            text={label}
        />
    );
}

function wizardButtons(step: number) {
    return (
        <>
            <span className="k-wizard-buttons-left">
                <span className="k-wizard-pager" data-figma-name={`Step ${step} of 3`}>
                    {`Step ${step} of 3`}
                </span>
            </span>
            <span className="k-wizard-buttons-right">
                {wizardButton('Submit', 'primary')}
                {wizardButton('Clear', 'base')}
            </span>
        </>
    );
}

function stepVariant(step: number, activeStep: number) {
    return [
        `Mode=${step <= activeStep ? 'Done' : 'Default'}`,
        'Orientation=Vertical',
        'Icon=false',
        'Simple Step=true',
        'Label=true',
        `State=${step === activeStep ? 'Current' : 'Normal'}`,
    ].join(', ');
}

function WizardStepper({
    activeStep,
    orientation,
    panelId,
}: {
    activeStep: number;
    orientation: 'horizontal' | 'vertical';
    panelId: string;
}) {
    const horizontal = orientation === 'horizontal';

    return (
        <Stepper
            data-figma-name="Stepper"
            data-figma-instance="Stepper"
            data-figma-instance-variant={`Orientation=${horizontal ? 'Horizontal' : 'Vertical'}, Content=Simple Text`}
            style={horizontal
                ? { display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)' }
                : { display: 'grid', gridTemplateRows: 'repeat(3, 1fr)' }}
        >
            <StepList
                orientation={orientation}
                wizardContext
                style={horizontal
                    ? { gridColumnStart: '1', gridColumnEnd: '-1' }
                    : { gridRowStart: '1', gridRowEnd: '-1' }}
            >
                {[ 1, 2, 3 ].map((step) => (
                    <Step
                        key={step}
                        first={step === 1}
                        last={step === 3}
                        done={step <= activeStep}
                        current={step === activeStep}
                        focus={step === activeStep}
                        optional
                        text={String(step)}
                        label={`Step ${step}`}
                        wizardContext
                        ariaControls={step === activeStep ? panelId : undefined}
                        data-figma-name="Step"
                        data-figma-instance="Step"
                        data-figma-instance-variant={stepVariant(step, activeStep)}
                        data-wizard-hide-optional=""
                        style={horizontal ? { maxWidth: '33.333%' } : { maxHeight: '33.333%' }}
                    />
                ))}
            </StepList>
            <ProgressBarNormal
                className={horizontal ? 'k-col-start-2 k-col-end-6' : 'k-top-5 k-row-start-1 k-row-end-3'}
                orientation={orientation}
                reverse={!horizontal}
                label={false}
                value={String((activeStep - 1) * 50)}
                aria-hidden="true"
            />
        </Stepper>
    );
}

function contentPlaceholder(height: number) {
    return (
        <div
            data-figma-name="Content Slot"
            data-figma-fill="--kendo-color-base-subtle"
            data-figma-sizing="fixed,fixed"
            style={{
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
                height,
                minHeight: height,
                background: 'var(--kendo-color-base-subtle)',
                color: 'var(--kendo-color-subtle)',
            }}
        >
            <span data-figma-name="Content Placeholder">Content Placeholder</span>
        </div>
    );
}

function WizardSpecimen({
    component,
    variant,
    activeStep,
    orientation,
    contentPosition,
    width,
    height,
    contentHeight,
}: {
    component: 'Wizard' | 'Wizard / Steps';
    variant: string;
    activeStep: number;
    orientation: 'horizontal' | 'vertical';
    contentPosition?: 'left' | 'right';
    width: number;
    height: number;
    contentHeight: number;
}) {
    const wizardId = `wizard-${component === 'Wizard' ? 'position' : 'steps'}-${variant.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`;
    const panelId = `${wizardId}-step-${activeStep}`;

    return (
        <Wizard
            id={wizardId}
            orientation={orientation}
            contentPosition={contentPosition}
            style={{ width, height }}
            data-figma-name={component}
            data-figma-component="Wizard"
            data-figma-variant={variant}
        >
            <WizardStepper activeStep={activeStep} orientation={orientation} panelId={panelId} />
            <WizardSteps>
                <WizardStep
                    id={panelId}
                    stepLabel={`Step ${activeStep} of 3`}
                    buttons={wizardButtons(activeStep)}
                    data-figma-name="Wizard Step"
                >
                    {contentPlaceholder(contentHeight)}
                </WizardStep>
            </WizardSteps>
        </Wizard>
    );
}

function PageHeaderContent() {
    return (
        <Column name="Header Text" gap={24} style={{ maxWidth: 720 }}>
            <h1 data-figma-name="Title">Wizard</h1>
            <Row
                name="Documentation"
                gap={8}
                align="center"
                data-figma-color="--kendo-color-secondary"
                data-figma-sizing="hug,hug"
                style={{
                    height: 28,
                    color: 'var(--kendo-color-secondary)',
                    fontSize: 20,
                    lineHeight: '28px',
                    textTransform: 'uppercase',
                    textDecoration: 'underline',
                }}
            >
                <Icon
                    icon="hyperlink-open"
                    variant="outline"
                    data-figma-name="Icon"
                    data-figma-instance="hyperlink-open"
                    data-figma-instance-variant="Style=Outline"
                    aria-hidden="true"
                    style={{ width: 24, height: 24, flex: 'none' }}
                />
                <span data-figma-name="Label" data-figma-text="Documentation">
                    Documentation
                </span>
            </Row>
            <p data-figma-name="Description">
                The Wizard component simplifies complex processes into manageable steps and guides users with clear, step-by-step navigation.
            </p>
        </Column>
    );
}

export default function WizardFigmaPage() {
    return (
        <Page gap={64} data-wizard-page="">
            <Column gap={32}>
                <PageHeader
                    name="Figma Header"
                    gap={64}
                    align="flex-start"
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <div
                        data-figma-name="Wizard Schematic Placeholder"
                        data-figma-fill="--kendo-color-base"
                        data-figma-sizing="fixed,fixed"
                        aria-hidden="true"
                        style={{
                            boxSizing: 'border-box',
                            width: 498.75,
                            height: 266,
                            flex: 'none',
                            borderRadius: 24,
                            background: 'var(--kendo-color-base)',
                        }}
                    />
                    <PageHeaderContent />
                </PageHeader>
                <div
                    data-figma-name="Figma Separator"
                    data-figma-stroke="--kendo-color-border-alt 50%"
                    data-figma-stroke-weight="2"
                    data-figma-stretch=""
                    style={{
                        width: '100%',
                        height: 2,
                        background: 'var(--kendo-color-border-alt)',
                        opacity: 0.5,
                    }}
                />
            </Column>

            <ComponentSet name="Wizard / Steps" layout="grid" columns={3} gap={32}>
                {[ 1, 2, 3 ].map((activeStep) => (
                    <Example key={activeStep} label={`Step=Step ${activeStep}`}>
                        <WizardSpecimen
                            component="Wizard / Steps"
                            variant={`Step=Step ${activeStep}`}
                            activeStep={activeStep}
                            orientation="horizontal"
                            width={500}
                            height={466}
                            contentHeight={246}
                        />
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet name="Wizard" layout="grid" columns={3} gap={32}>
                {contentPositions.map(({ name, orientation, contentPosition, width, height, contentHeight }) => (
                    <Example key={name} label={name}>
                        <WizardSpecimen
                            component="Wizard"
                            variant={`Content Position=${name}`}
                            activeStep={1}
                            orientation={orientation}
                            contentPosition={contentPosition}
                            width={width}
                            height={height}
                            contentHeight={contentHeight}
                        />
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
