import { Bubble } from '../../../src/bubble';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

export default function BubbleLayerFigmaPage() {
    return (
        <Page name="Bubble Layer page" gap={96}>
            <PageHeader name="Figma Header">
                <Row name="Header content" gap={64} align="center">
                    <Frame
                        name="Header Illustration Placeholder"
                        aria-hidden="true"
                        data-figma-fill="--kendo-color-base"
                        style={{
                            width: 466.5,
                            height: 266,
                            borderRadius: 24,
                            flexShrink: 0,
                            background: 'var(--kendo-color-base)',
                        }}
                    />
                    <Column name="Header Text">
                        <h1 data-figma-name="Title">Bubble Layer</h1>
                        <a
                            data-figma-name="Documentation"
                            data-figma-color="--kendo-color-secondary"
                            href="https://www.telerik.com/kendo-react-ui/components/map/"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                width: 'fit-content',
                                textDecoration: 'underline',
                            }}
                        >
                            <Icon icon="hyperlink-open" size="small" data-figma-name="Icon" />
                            <span data-figma-name="Label" data-figma-text="Documentation">Documentation</span>
                        </a>
                    </Column>
                </Row>
            </PageHeader>

            <ComponentSet name="Bubble Layer" layout="row" gap={40}>
                {([ 'Normal', 'Hover' ] as const).map(state => (
                    <Example key={state} label={state}>
                        <Bubble
                            data-figma-component="Bubble Layer"
                            data-figma-variant={`State=${state}`}
                            style={{ width: 35, height: 35 }}
                            hover={state === 'Hover'}
                        />
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
