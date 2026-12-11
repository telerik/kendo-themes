import { Button } from '../../button';
import { Grid, GridHeader, GridHeaderCell, GridHeaderTable, GridContainer, GridContent, GridTable, GridToolbar, GridPager } from '../../grid';
import { TableThead, TableTbody, TableRow, TableTd } from '../../table';

type Dir = 'rtl' | undefined;

type ExampleProps = {
    dir?: Dir;
    header?: boolean;
    scrollable?: boolean;
    toolbar?: boolean;
    pager?: boolean;
    angular?: boolean;
};

const Cols = () => (
    <colgroup>
        <col style={{ width: '33.33%' }} />
        <col style={{ width: '33.33%' }} />
        <col style={{ width: '33.33%' }} />
    </colgroup>
);

const HeaderRow = () => (
    <TableRow>
        <GridHeaderCell focus columnTitle="Name" />
        <GridHeaderCell columnTitle="City" />
        <GridHeaderCell focus columnTitle="Country" />
    </TableRow>
);

// Focus is set on the corner cells of the first and last rows.
const Body = () => (
    <TableTbody>
        <TableRow className="k-master-row">
            <TableTd focus>Maria Anders</TableTd>
            <TableTd>Berlin</TableTd>
            <TableTd focus>Germany</TableTd>
        </TableRow>
        <TableRow className="k-master-row" alt>
            <TableTd>Ana Trujillo</TableTd>
            <TableTd>México</TableTd>
            <TableTd>Mexico</TableTd>
        </TableRow>
        <TableRow className="k-master-row">
            <TableTd focus>Thomas Hardy</TableTd>
            <TableTd>London</TableTd>
            <TableTd focus>UK</TableTd>
        </TableRow>
    </TableTbody>
);

const Example = ({ dir, header = true, scrollable = true, toolbar = false, pager = false, angular = false }: ExampleProps) => (
    <Grid
        _renderAriaRoot
        dir={dir}
        toolbar={toolbar ? <GridToolbar><Button icon="plus">Add new</Button></GridToolbar> : undefined}
        pager={pager ? <GridPager type="input" pageTitleInfo={false} refresh={false} info={false} pagerSizeInfo={false} pageSizes={false} /> : undefined}
    >
        {scrollable ? (
            <>
                {header && (
                    <GridHeader>
                        <div className="k-grid-header-wrap">
                            <GridHeaderTable>
                                <Cols />
                                <TableThead><HeaderRow /></TableThead>
                            </GridHeaderTable>
                        </div>
                    </GridHeader>
                )}
                <GridContainer>
                    <GridContent>
                        <GridTable><Cols /><Body /></GridTable>
                    </GridContent>
                </GridContainer>
            </>
        ) : (
            <GridTable>
                <Cols />
                {header && <TableThead className={angular ? 'k-grid-header' : undefined}><HeaderRow /></TableThead>}
                <Body />
            </GridTable>
        )}
    </Grid>
);

const HeaderlessLocked = ({ dir }: { dir?: Dir }) => (
    <Grid _renderAriaRoot dir={dir} className="k-grid-lockedcolumns">
        <GridContainer>
            <div className="k-grid-content-locked" style={{ width: '33.33%' }}>
                <GridTable>
                    <colgroup><col /></colgroup>
                    <TableTbody>
                        <TableRow className="k-master-row"><TableTd focus>Maria Anders</TableTd></TableRow>
                        <TableRow className="k-master-row" alt><TableTd>Ana Trujillo</TableTd></TableRow>
                        <TableRow className="k-master-row"><TableTd focus>Thomas Hardy</TableTd></TableRow>
                    </TableTbody>
                </GridTable>
            </div>
            <GridContent>
                <GridTable>
                    <colgroup><col style={{ width: '50%' }} /><col style={{ width: '50%' }} /></colgroup>
                    <TableTbody>
                        <TableRow className="k-master-row"><TableTd focus>Berlin</TableTd><TableTd focus>Germany</TableTd></TableRow>
                        <TableRow className="k-master-row" alt><TableTd>México</TableTd><TableTd>Mexico</TableTd></TableRow>
                        <TableRow className="k-master-row"><TableTd focus>London</TableTd><TableTd focus>UK</TableTd></TableRow>
                    </TableTbody>
                </GridTable>
            </GridContent>
        </GridContainer>
    </Grid>
);

const examples: [string, ExampleProps][] = [
    ['Scrollable header', {}],
    ['Scrollable header with toolbar', { toolbar: true }],
    ['Scrollable header with pager', { pager: true }],
    ['Scrollable header with toolbar and pager', { toolbar: true, pager: true }],
    ['Non-scrollable header', { scrollable: false }],
    ['Non-scrollable Angular header', { scrollable: false, angular: true }],
    ['Non-scrollable header with toolbar', { scrollable: false, toolbar: true }],
    ['Non-scrollable header with pager', { scrollable: false, pager: true }],
    ['Non-scrollable header with toolbar and pager', { scrollable: false, toolbar: true, pager: true }],
    ['Headerless, scrollable', { header: false }],
    ['Headerless, scrollable with toolbar', { header: false, toolbar: true }],
    ['Headerless, scrollable with pager', { header: false, pager: true }],
    ['Headerless, non-scrollable', { header: false, scrollable: false }],
    ['Headerless, non-scrollable with toolbar', { header: false, scrollable: false, toolbar: true }],
    ['Headerless, non-scrollable with pager', { header: false, scrollable: false, pager: true }]
];

export default () => (
    <div id="test-area" className="k-d-grid k-grid-cols-2 k-gap-4">
        {examples.flatMap(([title, props]) => [
            <span key={`${title}-t`}>{title}</span>,
            <span key={`${title}-t-rtl`}>{title}, RTL</span>,
            <Example key={title} {...props} />,
            <Example key={`${title}-rtl`} {...props} dir="rtl" />
        ])}

        <span>Headerless with locked column</span>
        <span>Headerless with locked column, RTL</span>
        <HeaderlessLocked />
        <HeaderlessLocked dir="rtl" />
    </div>
);
