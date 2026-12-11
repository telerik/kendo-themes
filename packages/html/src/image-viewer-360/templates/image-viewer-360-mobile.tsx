import { ImageViewer360 } from "../image-viewer-360.spec";

export const ImageViewer360Mobile = ({ style, ...props }: any) => (
    <ImageViewer360 style={{ width: 320, height: 562, ...style }} {...props} />
);
