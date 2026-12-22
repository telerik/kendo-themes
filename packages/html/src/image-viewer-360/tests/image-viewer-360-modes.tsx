import { ImageViewer360 } from '../image-viewer-360.spec';
import { ImageViewer360Fullscreen } from '../templates/image-viewer-360-fullscreen';
import { ImageViewer360FullscreenControls } from '../templates/image-viewer-360-fullscreen-controls';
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
            <span>Fullscreen</span>
            <span>Fullscreen - controls revealed</span>
            <div className="fullscreen-host">
                <ImageViewer360Fullscreen />
            </div>
            <div className="fullscreen-host">
                <ImageViewer360FullscreenControls />
            </div>

            <span>Initial state</span>
            <span>Directional controls expanded</span>
            <ImageViewer360 />
            <ImageViewer360Expanded />

            <span>Rotated</span>
            <span>Zoom out limit reached</span>
            <ImageViewer360 rotated bearing={44} />
            <ImageViewer360 zoomOutDisabled />

            <span>Zoom in limit reached</span>
            <span></span>
            <ImageViewer360 zoomInDisabled />
            <span></span>
        </div>
    </>
);
