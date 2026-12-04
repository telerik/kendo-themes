import { PivotGridWithConfiguratorOpenedLeft, PivotGridWithConfiguratorOpenedRight } from '..';


export default () => (
    <>
        <div id="test-area" className="k-d-grid k-grid-cols-1">
            <section>
                <h3>Left</h3>
                <PivotGridWithConfiguratorOpenedLeft />
            </section>

            <section>
                <h3>Right</h3>
                <PivotGridWithConfiguratorOpenedRight />
            </section>
        </div>
    </>
);
