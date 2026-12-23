import { ImageViewer360 } from '../image-viewer-360.spec';
import { ImageViewer360Expanded } from '../templates/image-viewer-360-expanded';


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
            <ImageViewer360 style={{ width: 816, height: 562 }} />
            <ImageViewer360Expanded style={{ width: 816, height: 562 }} />
        </div>
    </>
);
