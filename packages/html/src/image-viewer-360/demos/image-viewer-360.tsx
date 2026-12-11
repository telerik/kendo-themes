import { ImageViewer360, KendoImageViewer360Props } from '../image-viewer-360.spec';
import { ImageViewer360Normal } from '../templates/image-viewer-360-normal';

const options = {};
const states = [];
const variants = [];
const defaults = {};
const modifiers = [];

export const ImageViewer360Demo = (props: KendoImageViewer360Props) => (
    <ImageViewer360Normal {...props} style={{ width: "640px", height: "540px" }} />
);

ImageViewer360Demo.options = options;
ImageViewer360Demo.states = states;
ImageViewer360Demo.variants = variants;
ImageViewer360Demo.defaultOptions = defaults;
ImageViewer360Demo.modifiers = modifiers;
ImageViewer360Demo.className = ImageViewer360.className;

export default ImageViewer360Demo;
