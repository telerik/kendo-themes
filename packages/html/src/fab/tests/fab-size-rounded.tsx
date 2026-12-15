import { FloatingActionButton, IconFloatingActionButton, IconTextFloatingActionButton, TextFloatingActionButton } from '..';


const styles = `
    #test-area {
        max-width: 1280px;
        grid-template-columns: auto repeat(12, max-content);
        column-gap: 8px;
        align-items: center;
    }
    #test-area small {
        white-space: nowrap;
    }
    .fab-size-header {
        grid-column: span 3;
    }
`;

export default () =>(
    <>
        <style>{styles}</style>
        <div id="test-area" className="k-d-grid">

            <span><small>rounded / size</small></span>
            <span className="fab-size-header">undefined</span>
            <span className="fab-size-header">small</span>
            <span className="fab-size-header">medium</span>
            <span className="fab-size-header">large</span>
            {FloatingActionButton.options.rounded.map((rounded) => (
                <>
                    <span>{`${rounded}`}</span>
                    {FloatingActionButton.options.size.map((size) => (
                        <>
                            <TextFloatingActionButton rounded={rounded} size={size} />
                            <IconTextFloatingActionButton rounded={rounded} size={size} />
                            <IconFloatingActionButton rounded={rounded} size={size} />
                        </>
                    ))}
                </>
            ))}
        </div>
    </>
);
