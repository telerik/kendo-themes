import "./theme.env.js";
import { PropertyGrid } from "../../packages/html/src/propertygrid/propertygrid.spec";
import { testKendoComponent } from "../utility";

const component = PropertyGrid.moduleName;
const group = component;
const className = PropertyGrid.className;

const dependencyClassNames = ["k-treelist", "k-grid", "k-svg-icon"];

const expected = [];

const unexpected = [];

testKendoComponent(component, group, className, dependencyClassNames, [...expected, ...unexpected]);
