import { ImageViewer360 } from "../image-viewer-360.spec";

export const ImageViewer360Desktop = ({ style, ...props }: any) => (
    <ImageViewer360 style={{ width: 816, height: 562, ...style }} {...props} />
);
