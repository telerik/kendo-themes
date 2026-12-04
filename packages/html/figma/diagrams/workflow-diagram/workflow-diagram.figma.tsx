import { Diagram } from '../../../src/diagram';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';
import {
    ConnectorInstance,
    ConnectorVariant,
    connectorTypes,
    ShapeInstance,
    ShapeVariant,
    shapeTypes,
} from './workflow-diagram-examples';

function BranchLabel({ name, left, top, width }: {
    name: 'No' | 'Yes';
    left: number;
    top: number;
    width: number;
}) {
    return (
        <span
            data-figma-name={name}
            style={{
                position: 'absolute',
                left,
                top,
                width,
                height: 16,
                color: 'var(--kendo-color-on-app-surface)',
                fontFamily: 'Inter, sans-serif',
                fontSize: 16,
                fontWeight: 400,
                lineHeight: '16px',
                whiteSpace: 'nowrap',
            }}
        >
            {name}
        </span>
    );
}

function WorkflowGraph() {
    return (
        <Diagram
            aria-label="Workflow diagram"
            data-figma-component="Workflow Diagram"
            data-figma-name="Workflow Diagram"
            style={{
                position: 'relative',
                display: 'block',
                boxSizing: 'border-box',
                width: 649,
                height: 778,
                overflow: 'visible',
                padding: 0,
                margin: 0,
            }}
        >
            <div
                data-figma-name="Workflow Diagram Slot"
                data-figma-slot="Workflow Diagram Slot"
                style={{ position: 'relative', width: '100%', height: '100%', overflow: 'visible' }}
            >
                <ConnectorInstance type="Arrow-Frame-Open-Top-Right" left={105} top={153} />
                <ConnectorInstance type="Arrow-Up-Right" left={52.5} top={625} />
                <ConnectorInstance type="Arrow-Left" left={150} top={743} />
                <ConnectorInstance type="Arrow-Right" left={261} top={743} />
                <ConnectorInstance type="Arrow-Right" left={414} top={743} />
                <ConnectorInstance type="Arrow-Down" left={205.5} top={73} />
                <ConnectorInstance type="Arrow-Down" left={205.5} top={191} />
                <ConnectorInstance type="Arrow-Down" left={205.5} top={309} />
                <ConnectorInstance type="Arrow-Down" left={205.5} top={427} />
                <ConnectorInstance type="Arrow-Down" left={205.5} top={545} />
                <ConnectorInstance type="Arrow-Down" left={205.5} top={663} />

                <ShapeInstance type="Decision" left={153} top={354} label="Approved?" />
                <ShapeInstance type="Decision" left={153} top={708} label="Bugs found?" />
                <ShapeInstance type="Document" left={153} top={236} label="Specification" />
                <ShapeInstance type="Process" left={153} top={118} label={'Define\nrequirements'} />
                <ShapeInstance type="Process" left={153} top={472} label="Develop" />
                <ShapeInstance type="Process" left={153} top={590} label={'Quality\nassurance'} />
                <ShapeInstance type="Process" left={306} top={708} label="Release" />
                <ShapeInstance type="Process" left={0} top={708} label="Bug fixing" />
                <ShapeInstance type="Terminator" left={110.5} top={0} label="Start" />

                <BranchLabel name="No" left={78.5} top={263} width={22} />
                <BranchLabel name="Yes" left={208.805} top={441} width={28} />
                <BranchLabel name="Yes" left={115} top={722} width={28} />
                <BranchLabel name="No" left={271} top={722} width={22} />
                <ShapeInstance type="Terminator" left={459} top={708} label="Done" />
            </div>
        </Diagram>
    );
}

export default function WorkflowDiagramFigma() {
    return (
        <Page name="Workflow Diagram page" gap={96}>
            <PageHeader
                name="Figma Header"
                data-figma-name="Figma Header"
                data-figma-instance="_Base Figma Header"
                gap={64}
            >
                <Frame
                    name="components-chip-schematic"
                    data-figma-name="components-chip-schematic"
                    data-figma-hidden=""
                    aria-hidden="true"
                    style={{
                        width: 496.923,
                        height: 266,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <Column name="Header text" gap={24} style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}>
                    <h1 data-figma-name="Workflow Diagram">Workflow Diagram</h1>
                    <div
                        data-figma-name="Link"
                        data-figma-instance="Link"
                        data-figma-hidden=""
                        aria-hidden="true"
                    >
                        <span data-figma-name="DOCUMENTATION">DOCUMENTATION</span>
                    </div>
                    <p
                        data-figma-name="Description"
                        data-figma-hidden=""
                        aria-hidden="true"
                    >
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.
                    </p>
                </Column>
            </PageHeader>

            <Row name="Workflow Diagram and parts" gap={128} align="start">
                <Example label="Workflow Diagram" data-figma-name="Workflow Diagram">
                    <WorkflowGraph />
                </Example>

                <Column name="Diagram parts" gap={64}>
                    <ComponentSet name="Shapes" layout="grid" columns={2} gap={32}>
                        {shapeTypes.map((type) => (
                            <Example key={type} label={`Type=${type}`} data-figma-name={`Type=${type}`}>
                                <ShapeVariant type={type} />
                            </Example>
                        ))}
                    </ComponentSet>

                    <ComponentSet name="Connectors" layout="grid" columns={4} gap={24}>
                        {connectorTypes.map((type) => (
                            <Example key={type} label={`Type=${type}`} data-figma-name={`Type=${type}`}>
                                <ConnectorVariant type={type} />
                            </Example>
                        ))}
                    </ComponentSet>
                </Column>
            </Row>
        </Page>
    );
}
