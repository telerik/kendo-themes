import { GanttNormal } from "..";
import { GridHeader, GridHeaderTable, GridHeaderCell, GridContainer, GridContent, GridTable } from "../../grid";
import { Icon } from "../../icon";
import { Splitter, SplitterPane } from "../../splitter";
import { TableThead, TableRow, TableTbody, TableTd } from "../../table";
import { TreeList } from "../../treelist";

export default () => (
    <div id="test-area" className="k-d-grid k-gap-6">
        <section>
            <h4>Blank toggle icons</h4>
            <GanttNormal children={(
                <Splitter className="k-gantt-splitter" panes={[
                    <SplitterPane key="gantt-treelist-pane" className="k-gantt-treelist" flexBasis="60%">
                        <TreeList _renderAriaRoot>
                            <GridHeader>
                                <div className="k-grid-header-wrap">
                                    <GridHeaderTable style={{ minWidth: "250px" }}>
                                        <colgroup>
                                            <col style={{ width: "50px" }} />
                                            <col />
                                        </colgroup>
                                        <TableThead>
                                            <TableRow>
                                                <GridHeaderCell rowspan={1} columnTitle="ID"></GridHeaderCell>
                                                <GridHeaderCell rowspan={1} columnTitle="Title"></GridHeaderCell>
                                            </TableRow>
                                        </TableThead>
                                    </GridHeaderTable>
                                </div>
                            </GridHeader>
                            <GridContainer>
                                <GridContent style={{ height: "230px" }}>
                                    <GridTable style={{ minWidth: "250px" }}>
                                        <colgroup>
                                            <col style={{ width: "50px" }} />
                                            <col />
                                        </colgroup>
                                        <TableTbody>
                                        <TableRow>
                                            <TableTd>7</TableTd>
                                            <TableTd>
                                                <Icon className="k-treelist-toggle" icon="chevron-down" />
                                                Software validation, research and implementation
                                            </TableTd>
                                        </TableRow>
                                        <TableRow alt>
                                            <TableTd>18</TableTd>
                                            <TableTd>
                                                <Icon className="k-treelist-toggle" icon="none" />
                                                <Icon className="k-treelist-toggle" icon="none" />
                                                Project Kickoff
                                            </TableTd>
                                        </TableRow>
                                        <TableRow>
                                            <TableTd>11</TableTd>
                                            <TableTd>
                                                <Icon className="k-treelist-toggle" icon="none" />
                                                <Icon className="k-treelist-toggle" icon="chevron-down" />
                                                Research
                                            </TableTd>
                                        </TableRow>
                                        <TableRow alt>
                                            <TableTd>19</TableTd>
                                            <TableTd>
                                                <Icon className="k-treelist-toggle" icon="none" />
                                                <Icon className="k-treelist-toggle" icon="none" />
                                                <Icon className="k-treelist-toggle" icon="none" />
                                                Validation with Customers
                                            </TableTd>
                                        </TableRow>
                                        <TableRow>
                                            <TableTd>20</TableTd>
                                            <TableTd>
                                                <Icon className="k-treelist-toggle" icon="none" />
                                                <Icon className="k-treelist-toggle" icon="none" />
                                                <Icon className="k-treelist-toggle" icon="none" />
                                                Market Research
                                            </TableTd>
                                        </TableRow>
                                        </TableTbody>
                                    </GridTable>
                                </GridContent>
                            </GridContainer>
                        </TreeList>
                    </SplitterPane>,
                    <SplitterPane key="gantt-timeline-pane" className="k-gantt-timeline-pane"></SplitterPane>
                ]} />
            )} />
        </section>
        <section>
            <h4>--kendo-treelist-level CSS variable on the hierarchy cell (Title)</h4>
            <GanttNormal children={(
                <Splitter className="k-gantt-splitter" panes={[
                    <SplitterPane key="gantt-treelist-pane" className="k-gantt-treelist" flexBasis="60%">
                        <TreeList _renderAriaRoot>
                            <GridHeader>
                                <div className="k-grid-header-wrap">
                                    <GridHeaderTable style={{ minWidth: "250px" }}>
                                        <colgroup>
                                            <col style={{ width: "50px" }} />
                                            <col />
                                        </colgroup>
                                        <TableThead>
                                            <TableRow>
                                                <GridHeaderCell rowspan={1} columnTitle="ID"></GridHeaderCell>
                                                <GridHeaderCell rowspan={1} columnTitle="Title"></GridHeaderCell>
                                            </TableRow>
                                        </TableThead>
                                    </GridHeaderTable>
                                </div>
                            </GridHeader>
                            <GridContainer>
                                <GridContent style={{ height: "230px" }}>
                                    <GridTable style={{ minWidth: "250px" }}>
                                        <colgroup>
                                            <col style={{ width: "50px" }} />
                                            <col />
                                        </colgroup>
                                        <TableTbody>
                                        <TableRow style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd>7</TableTd>
                                            <TableTd className="k-treelist-hierarchy-cell">
                                                <Icon className="k-treelist-toggle" icon="chevron-down" />
                                                Software validation, research and implementation
                                            </TableTd>
                                        </TableRow>
                                        <TableRow alt style={{ "--kendo-treelist-level": 2 } as React.CSSProperties}>
                                            <TableTd>18</TableTd>
                                            <TableTd className="k-treelist-hierarchy-cell">
                                                Project Kickoff
                                            </TableTd>
                                        </TableRow>
                                        <TableRow style={{ "--kendo-treelist-level": 2 } as React.CSSProperties}>
                                            <TableTd>11</TableTd>
                                            <TableTd className="k-treelist-hierarchy-cell">
                                                <Icon className="k-treelist-toggle" icon="chevron-down" />
                                                Research
                                            </TableTd>
                                        </TableRow>
                                        <TableRow alt style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                            <TableTd>19</TableTd>
                                            <TableTd className="k-treelist-hierarchy-cell">
                                                Validation with Customers
                                            </TableTd>
                                        </TableRow>
                                        <TableRow style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                            <TableTd>20</TableTd>
                                            <TableTd className="k-treelist-hierarchy-cell">
                                                Market Research
                                            </TableTd>
                                        </TableRow>
                                        </TableTbody>
                                    </GridTable>
                                </GridContent>
                            </GridContainer>
                        </TreeList>
                    </SplitterPane>,
                    <SplitterPane key="gantt-timeline-pane" className="k-gantt-timeline-pane"></SplitterPane>
                ]} />
            )} />
        </section>
    </div>
);
