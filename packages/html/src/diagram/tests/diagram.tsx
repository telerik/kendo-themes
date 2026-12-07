import { Button } from '../../button';
import { Diagram } from '../diagram.spec';
import { Textbox } from '../../textbox';
import { Toolbar } from '../../toolbar';

export default () => (
    <div id="test-area" className="k-d-grid k-gap-4">
        <Toolbar>
            <Button>Undo</Button>
            <Button>Redo</Button>
            <Textbox aria-label="Diagram title" value="Process flow" showClearButton={false} showValidationIcon={false} />
        </Toolbar>
        <Diagram aria-label="Process flow diagram">
            <svg viewBox="0 0 240 100">
                <rect x="8" y="24" width="72" height="40" rx="4" fill="var(--kendo-color-surface)" stroke="var(--kendo-color-border)" />
                <path d="M80 44 H160" fill="none" stroke="var(--kendo-color-primary)" strokeWidth="2" />
                <rect x="160" y="24" width="72" height="40" rx="4" fill="var(--kendo-color-primary)" stroke="var(--kendo-color-primary)" />
            </svg>
        </Diagram>
    </div>
);
