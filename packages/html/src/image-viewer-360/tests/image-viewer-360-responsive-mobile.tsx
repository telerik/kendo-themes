import { ImageViewer360Mobile } from '../templates/image-viewer-360-mobile';
import { ImageViewer360MobileLandscape } from '../templates/image-viewer-360-mobile-landscape';


const styles = `
    #test-area {
        grid-template-columns: repeat(2, auto);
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
            <span>Mobile</span>
            <span>Mobile landscape</span>

            <ImageViewer360Mobile />
            <ImageViewer360MobileLandscape />

            <ImageViewer360Mobile directionalExpanded />
            <ImageViewer360MobileLandscape directionalExpanded />
        </div>
    </>
);
