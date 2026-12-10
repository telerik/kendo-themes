import { ImageViewer360Normal } from '../templates/image-viewer-360-normal';
import { ImageViewer360Expanded } from '../templates/image-viewer-360-expanded';
import { ImageViewer360Empty } from '../templates/image-viewer-360-empty';


const styles = `
    #test-area {
        grid-template-columns: repeat(2, 1fr);
    }
    .k-image-viewer-360 {
        height: 360px;
    }
`;

export default () =>(
    <>
        <style>{styles}</style>
        <div id="test-area" className="k-d-grid">
            <span>RTL expanded</span>
            <span>RTL empty</span>
            <ImageViewer360Expanded dir="rtl" />
            <ImageViewer360Empty dir="rtl" />

            <span>RTL rotated</span>
            <span></span>
            <ImageViewer360Normal dir="rtl" rotated bearing="044°" />
        </div>
    </>
);
