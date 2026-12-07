import {
    PivotGridWithConfiguratorBottom,
    PivotGridWithConfiguratorLeft,
    PivotGridWithConfiguratorRight,
    PivotGridWithConfiguratorTop
} from '..';


export default () => (
    <>
        <div id="test-area" className="k-d-grid k-grid-cols-1">
            <section>
                <h3>Left</h3>
                <PivotGridWithConfiguratorLeft />
            </section>

            <section>
                <h3>Right</h3>
                <PivotGridWithConfiguratorRight />
            </section>

            <section>
                <h3>Top</h3>
                <PivotGridWithConfiguratorTop />
            </section>

            <section>
                <h3>Bottom</h3>
                <PivotGridWithConfiguratorBottom />
            </section>
        </div>
    </>
);
