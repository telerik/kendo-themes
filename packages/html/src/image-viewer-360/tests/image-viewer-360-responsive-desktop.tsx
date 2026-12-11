import { ImageViewer360Desktop } from '../templates/image-viewer-360-desktop';


const styles = `
    #test-area {
        grid-template-columns: auto;
        align-items: start;
        gap: 16px;
    }
    .k-image-viewer-360 {
        max-width: 100%;
    }
`;

export default () =>(
    <>
        <style>{styles}</style>
        <div id="test-area" className="k-d-grid">
            <span>Desktop / Tablet</span>
            <ImageViewer360Desktop />
            <ImageViewer360Desktop directionalExpanded />
        </div>
    </>
);
