import { ImageViewer360Normal } from '../templates/image-viewer-360-normal';
import { ImageViewer360Fullscreen } from '../templates/image-viewer-360-fullscreen';
import { ImageViewer360FullscreenControls } from '../templates/image-viewer-360-fullscreen-controls';
import { ImageViewer360Rotated } from '../templates/image-viewer-360-rotated';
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
            <span>Embedded</span>
            <span>Fullscreen</span>
            <ImageViewer360Normal />
            <div className="fullscreen-host">
                <ImageViewer360Fullscreen />
            </div>

            <span>Fullscreen with controls</span>
            <span>Directional controls expanded</span>
            <div className="fullscreen-host">
                <ImageViewer360FullscreenControls />
            </div>
            <ImageViewer360Expanded />

            <span>Rotated</span>
            <span></span>
            <ImageViewer360Rotated />
        </div>
    </>
);
