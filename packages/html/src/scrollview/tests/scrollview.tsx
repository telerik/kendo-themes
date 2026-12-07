import { ScrollViewNavigationArrow, ScrollViewNormal, ScrollViewPagerItem } from '../../scrollview';

const style = `
    .k-scrollview {
        width: 100%;
        height: 300px;
    }

    .k-scrollview { background: gray !important; }
    .k-scrollview-dark { background: white !important; }
    .k-scrollview-light { background: black !important; }
`;

export default () =>(
    <>
        <style>{style}</style>
        <div id="test-area" className="k-d-grid k-grid-cols-3">

            <span>Light mode</span>
            <span>Normal</span>
            <span>Dark mode</span>

            <ScrollViewNormal mode="light" />
            <ScrollViewNormal />
            <ScrollViewNormal mode="dark" />

            <span>Pager disabled</span>
            <span></span>
            <span></span>

            <ScrollViewNormal mode="light" pager={false} />
            <ScrollViewNormal pager={false} />
            <ScrollViewNormal mode="dark" pager={false} />

            <span>Pager item states</span>
            <div className="k-scrollview-nav">
                <ScrollViewPagerItem />
                <ScrollViewPagerItem hover />
                <ScrollViewPagerItem focus />
                <ScrollViewPagerItem selected />
                <ScrollViewPagerItem selected hover />
                <ScrollViewPagerItem selected focus />
            </div>
            <span></span>

            <span>Navigation arrow states</span>
            {([ 'previous', 'next' ] as const).map(direction => (
                <div key={direction} className="k-d-flex k-gap-4">
                    {[ false, true ].map(hover => (
                        <div key={String(hover)} style={{ position: 'relative', width: 64, height: 64 }}>
                            <ScrollViewNavigationArrow direction={direction} hover={hover} />
                        </div>
                    ))}
                </div>
            ))}
        </div>
    </>
);
