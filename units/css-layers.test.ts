import * as sass from "sass";
import * as path from "path";
import postcss from "postcss";
import { describe, it, expect } from "vitest";

const packagesDir = path.resolve(__dirname, "../packages");
const nodeModulesDir = path.resolve(__dirname, "../node_modules");

const compile = (pkg: string) => sass.compileString(
    `@use "${pkg}/scss/all.scss";`,
    { loadPaths: [packagesDir, nodeModulesDir], logger: sass.Logger.silent }
).css;

const order = "kendo.tokens, kendo.base, kendo.components, kendo.utilities";

describe.each(["default", "bootstrap", "material", "classic", "fluent", "meridian"])("%s css layers", (theme) => {
    it("should wrap the output in kendo sub-layers", () => {
        const root = postcss.parse(compile(theme));
        const layers = root.nodes.filter((node): node is postcss.AtRule => node.type === "atrule" && node.name === "layer");
        const looseRules = root.nodes.filter((node): node is postcss.Rule => node.type === "rule" && node.selector.includes(".k-"));
        const tokens = layers.find((layer) => layer.params === "kendo.tokens");

        expect(layers.map((layer) => layer.params)).toEqual([order, "kendo.tokens", "kendo.base", "kendo.components"]);
        expect(tokens?.toString()).toContain("--kendo-color-primary:");
        expect(looseRules.map((rule) => rule.selector)).toEqual([]);
    });
}, 60000);

describe("utils css layers", () => {
    it("should wrap the output in the utilities sub-layer", () => {
        const root = postcss.parse(compile("utils"));
        const layers = root.nodes.filter((node): node is postcss.AtRule => node.type === "atrule" && node.name === "layer");

        expect(layers.map((layer) => layer.params)).toEqual([order, "kendo.utilities"]);
        expect(root.nodes.filter((node) => node.type === "rule")).toEqual([]);
    });
});
