import "./theme.env.js";
import { ImageViewer360 } from "../../packages/html/src/image-viewer-360/image-viewer-360.spec";
import { testKendoComponent } from "../utility";

const component = ImageViewer360.moduleName;
const group = "image-viewer-360";
const className = ImageViewer360.className;

const dependencyClassNames = [
    "k-button",
    "k-button-group",
    "k-loader",
    "k-svg-icon"
];

const expected = [];

const unexpected = [];

testKendoComponent(component, group, className, dependencyClassNames, [...expected, ...unexpected]);
