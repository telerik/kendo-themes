import { PivotGridWithConfiguratorOpenedBottom, PivotGridWithConfiguratorOpenedTop } from '..';


export default () => (
    <>
        <div id="test-area" className="k-d-grid k-grid-cols-1">
            <section>
                <h3>Top</h3>
                <PivotGridWithConfiguratorOpenedTop />
            </section>

            <section>
                <h3>Bottom</h3>
                <PivotGridWithConfiguratorOpenedBottom />
            </section>
        </div>
    </>
);
