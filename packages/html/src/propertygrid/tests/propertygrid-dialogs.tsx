import { Button } from "../../button";
import { DialogNonModal } from "../../dialog";
import { FormField } from "../../form";
import { NumericTextbox } from "../../numerictextbox";

const styles = `
    .k-dialog {
        width: 348px;
    }

    section {
        height: 260px;
        transform: translate( 0, 0 );
    }
`;

export default () => (
    <>
        <style>{styles}</style>
        <div id="test-area" className="k-d-grid k-grid-cols-1">
            <section>
                <DialogNonModal
                    title="Resize column"
                    actionButtonsAlign="end"
                    actionButtons={
                        <>
                            <Button icon="cancel">Cancel</Button>
                            <Button icon="check" themeColor="primary">Apply</Button>
                        </>
                    }
                >
                    <FormField
                        label="Set column size in px"
                        editor={<NumericTextbox value="240" showSpinButton />}
                    />
                </DialogNonModal>
            </section>
        </div>
    </>
);
