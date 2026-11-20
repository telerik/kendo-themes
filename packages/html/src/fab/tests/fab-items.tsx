import { FloatingActionButtonItems, FloatingActionButtonItem, IconFloatingActionButton, FloatingActionButton } from '../../fab';


const styles = `
    #test-area {
        grid-template-columns: 150px repeat(3, 1fr);
    }
    .fab-container {
        padding: 16px;
        border: 1px solid #ccc;
    }
`;

const directions = [
    { title: "Downward - Left Labels", position: "bottom", align: "right", className: "k-flex-col k-align-items-end" },
    { title: "Downward - Right Labels", position: "bottom", align: "left", className: "k-flex-col k-align-items-start" },
    { title: "Upward - Left Labels", position: "top", align: "right", className: "k-flex-col-reverse k-align-items-end" },
    { title: "Upward - Right Labels", position: "top", align: "left", className: "k-flex-col-reverse k-align-items-start" }
] as const;

export default () => (
    <>
        <style>{styles}</style>
        <div id="test-area" className="k-d-grid">

            <span></span>
            <span>Small</span>
            <span>Medium</span>
            <span>Large</span>

            {directions.map(({ title, position, align, className }) => (
                <>
                    <span>{title}</span>
                    {FloatingActionButton.options.size.filter((size) => size !== undefined).map((size) => (
                        <div className={`fab-container k-d-flex ${className}`}>
                            <IconFloatingActionButton size={size} />
                            <div className="k-fab-popup k-popup k-popup-transparent">
                                <FloatingActionButtonItems position={position}>
                                    {[ "normal", ...FloatingActionButtonItem.states ].map((state) => (
                                        <FloatingActionButtonItem text={state} icon={state === "disabled" ? "cancel" : "pencil"} align={align} {...{ [state]: true }}/>
                                    ))}
                                </FloatingActionButtonItems>
                            </div>
                        </div>
                    ))}
                </>
            ))}
        </div>
    </>
);
