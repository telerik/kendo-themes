import { Step, StepList, Stepper } from '..';
import type { KendoStepProps, StepState } from '..';

const examples: Array<{ name: string; props: KendoStepProps & StepState }> = [
    { name: 'Normal', props: {} },
    { name: 'Current', props: { current: true } },
    { name: 'Valid', props: { valid: true } },
    { name: 'Invalid', props: { invalid: true } },
    { name: 'Disabled', props: { disabled: true } },
    { name: 'Optional', props: { optional: true } },
    { name: 'Optional only', props: { label: undefined, optional: true, valid: true } },
];

export default () => (
    <div id="test-area" className="k-d-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
        {examples.flatMap(({ name, props }) => [
            <section key={`${name}-indicator`}>
                <h4>{name}: indicator and label</h4>
                <Stepper>
                    <StepList>
                        <Step text="1" label="Step Label" {...props} />
                    </StepList>
                </Stepper>
            </section>,
            <section key={`${name}-label-only`}>
                <h4>{name}: label-only step</h4>
                <Stepper>
                    <StepList>
                        <Step label="Step Label" {...props} />
                    </StepList>
                </Stepper>
            </section>,
        ])}
        {[
            { name: 'Success indicator', icon: 'check', valid: true },
            { name: 'Error indicator', icon: 'info-circle', invalid: true },
        ].flatMap(({ name, ...props }) => ([ 'horizontal', 'vertical' ] as const).map((orientation) => (
            <section key={`${name}-${orientation}`}>
                <h4>{name}: {orientation} list</h4>
                <Stepper>
                    <StepList orientation={orientation}>
                        <Step label="Step Label" showValidationIcon={false} {...props} />
                    </StepList>
                </Stepper>
            </section>
        )))}
    </div>
);
