import { ImageViewer360Normal } from '../templates/image-viewer-360-normal';
import { ImageViewer360Empty } from '../templates/image-viewer-360-empty';
import { ImageViewer360Loading } from '../templates/image-viewer-360-loading';
import { ImageViewer360Error } from '../templates/image-viewer-360-error';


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
            <span>Empty</span>
            <span>Loading</span>
            <ImageViewer360Empty />
            <ImageViewer360Loading />

            <span>Error</span>
            <span>Loaded</span>
            <ImageViewer360Error statusDescription="Lorem ipsum dolor sit amet" />
            <ImageViewer360Normal />
        </div>
    </>
);
