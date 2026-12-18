import { ImageViewer360 } from '../image-viewer-360.spec';
import { ImageViewer360Fullscreen } from '../templates/image-viewer-360-fullscreen';
import { ImageViewer360Expanded } from '../templates/image-viewer-360-expanded';


const styles = `
    #test-area {
        grid-template-columns: repeat(2, 1fr);
    }
    .k-image-viewer-360 {
        height: 360px;
    }
    .fullscreen-host {
        height: 360px;
        position: relative;
        transform: translateZ(0);
    }
`;

export default () =>(
    <>
        <style>{styles}</style>
        <div id="test-area" className="k-d-grid">
            <span>Initial state</span>
            <span>Fullscreen</span>
            <ImageViewer360 />
            <div className="fullscreen-host">
                <ImageViewer360Fullscreen />
            </div>

            <span>Directional controls expanded</span>
            <span>Rotated</span>
            <ImageViewer360Expanded />
            <ImageViewer360 rotated bearing={44} />

            <span>Zoom out limit reached</span>
            <span>Zoom in limit reached</span>
            <ImageViewer360 zoomOutDisabled />
            <ImageViewer360 zoomInDisabled />
        </div>
    </>
);
