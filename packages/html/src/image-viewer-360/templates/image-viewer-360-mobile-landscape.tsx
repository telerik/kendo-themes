import { ImageViewer360 } from "../image-viewer-360.spec";

export const ImageViewer360MobileLandscape = ({ style, ...props }: any) => (
    <ImageViewer360 style={{ width: 562, height: 320, ...style }} {...props} />
);
