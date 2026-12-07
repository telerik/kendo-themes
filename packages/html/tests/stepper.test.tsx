import { JSDOM } from 'jsdom';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Step, StepLabel, StepList, Stepper } from '../src/stepper';

describe('StepLabel', () => {
    it('renders reusable label content and forwards span attributes', () => {
        const { document } = new JSDOM(renderToStaticMarkup(
            <StepLabel label="Delivery" optional className="custom-label" id="delivery-label" title="Delivery details" />
        )).window;
        const label = document.querySelector('#delivery-label');

        expect(label?.className).toBe('custom-label k-step-label');
        expect(label?.getAttribute('title')).toBe('Delivery details');
        expect(label?.querySelector('.k-step-text')?.textContent).toBe('Delivery');
        expect(label?.querySelector('.k-step-label-optional')?.textContent).toBe('(Optional)');
        expect(label?.querySelector('.k-step, .k-step-link')).toBeNull();
    });

    it.each([
        { valid: true, invalid: false, icon: 'check-circle' },
        { valid: false, invalid: true, icon: 'warning-circle' },
        { valid: true, invalid: true, icon: 'warning-circle' },
    ])('renders $icon for valid=$valid, invalid=$invalid', ({ valid, invalid, icon }) => {
        const { document } = new JSDOM(renderToStaticMarkup(
            <StepLabel label="Delivery" valid={valid} invalid={invalid} />
        )).window;
        const label = document.querySelector('.k-step-label');

        expect(label?.querySelectorAll('.k-icon')).toHaveLength(1);
        expect(label?.querySelector(`.k-svg-i-${icon}`)).not.toBeNull();
        expect(label?.hasAttribute('valid')).toBe(false);
        expect(label?.hasAttribute('invalid')).toBe(false);
    });

    it('preserves indicator-label, label-only, and optional-only Step composition', () => {
        const { document } = new JSDOM(renderToStaticMarkup(
            <Stepper>
                <StepList>
                    <Step text="1" label="Delivery" current valid optional />
                    <Step label="Payment" disabled />
                    <Step optional valid />
                </StepList>
            </Stepper>
        )).window;
        const labels = document.querySelectorAll('.k-step-label');

        expect(labels).toHaveLength(3);
        expect(labels[0].matches(':only-child')).toBe(false);
        expect(labels[0].previousElementSibling?.className).toBe('k-step-indicator');
        expect(labels[0].closest('.k-step')?.classList.contains('k-step-current')).toBe(true);
        expect(labels[0].querySelector('.k-svg-i-check-circle')).not.toBeNull();
        expect(labels[1].matches(':only-child')).toBe(true);
        expect(labels[1].closest('.k-step')?.classList.contains('k-disabled')).toBe(true);
        expect(labels[2].querySelector('.k-step-text, .k-icon')).toBeNull();
        expect(labels[2].textContent).toBe('(Optional)');
    });

    it.each([
        { state: 'valid', stateClass: 'k-step-success', icon: 'check' },
        { state: 'invalid', stateClass: 'k-step-error', icon: 'info-circle' },
    ])('can omit duplicate $state label validation without losing Step state', ({ state, stateClass, icon }) => {
        const { document } = new JSDOM(renderToStaticMarkup(
            <Stepper>
                <StepList>
                    <Step {...{ [state]: true }} icon={icon} label="Delivery" optional current showValidationIcon={false} />
                    <Step {...{ [state]: true }} icon={icon} label="Delivery" />
                </StepList>
            </Stepper>
        )).window;
        const steps = document.querySelectorAll('.k-step');
        const label = steps[0].querySelector('.k-step-label');

        expect(steps[0].classList.contains(stateClass)).toBe(true);
        expect(steps[0].querySelector(`.k-step-indicator .k-svg-i-${icon}`)).not.toBeNull();
        expect(steps[0].querySelector('.k-step-link')?.getAttribute('aria-current')).toBe('step');
        expect(steps[0].hasAttribute('showvalidationicon')).toBe(false);
        expect(label?.querySelector('.k-step-text')?.textContent).toBe('Delivery');
        expect(label?.querySelector('.k-step-label-optional')?.textContent).toBe('(Optional)');
        expect(label?.querySelector('.k-icon')).toBeNull();
        expect(steps[1].querySelectorAll('.k-step-label .k-icon')).toHaveLength(1);
    });
});
