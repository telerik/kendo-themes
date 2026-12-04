/* global figma */
const fields = [
    'visible', 'locked', 'opacity', 'blendMode', 'isMask', 'rotation',
    'x', 'y', 'width', 'height', 'relativeTransform', 'absoluteTransform', 'absoluteBoundingBox', 'absoluteRenderBounds', 'constraints',
    'layoutMode', 'layoutWrap', 'primaryAxisSizingMode', 'counterAxisSizingMode',
    'layoutSizingHorizontal', 'layoutSizingVertical', 'primaryAxisAlignItems', 'counterAxisAlignItems',
    'counterAxisAlignContent', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom',
    'itemSpacing', 'counterAxisSpacing', 'itemReverseZIndex', 'strokesIncludedInLayout',
    'layoutAlign', 'layoutGrow', 'layoutPositioning', 'minWidth', 'maxWidth', 'minHeight', 'maxHeight',
    'clipsContent', 'cornerRadius', 'topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius',
    'cornerSmoothing', 'strokeWeight', 'strokeTopWeight', 'strokeRightWeight', 'strokeBottomWeight', 'strokeLeftWeight',
    'strokeAlign', 'strokeCap', 'strokeJoin', 'dashPattern', 'characters', 'fontName', 'fontSize', 'fontWeight',
    'lineHeight', 'letterSpacing', 'textAutoResize', 'textAlignHorizontal', 'textAlignVertical', 'textCase',
    'textDecoration', 'textTruncation', 'maxLines', 'isExposedInstance', 'variantProperties', 'description',
    'componentPropertyReferences', 'componentPropertyDefinitions', 'componentProperties',
    'fillStyleId', 'strokeStyleId', 'effectStyleId', 'textStyleId', 'gridStyleId',
    'fills', 'strokes', 'effects', 'boundVariables',
];

const plain = (value) => value === figma.mixed ? 'MIXED' : value;
const identity = ({ id, type, name }) => ({ id, type, name });

export async function captureNode(root, page) {
    const referencedVariables = new Map();
    const referencedStyles = new Map();
    const ancestors = [];
    for (let parent = root.parent; parent; parent = parent.parent) {
        ancestors.push({ ...identity(parent), description: parent.description });
    }

    async function collectVariables(value) {
        if (!value || typeof value !== 'object') {
            return;
        }
        if (value.type !== 'VARIABLE_ALIAS' || typeof value.id !== 'string') {
            for (const child of Object.values(value)) {
                await collectVariables(child);
            }
            return;
        }
        if (!referencedVariables.has(value.id)) {
            const variable = await figma.variables.getVariableByIdAsync(value.id);
            referencedVariables.set(value.id, variable ? {
                id: variable.id,
                name: variable.name,
                remote: variable.remote,
                collection: variable.variableCollectionId,
                valuesByMode: variable.valuesByMode,
            } : null);
            await collectVariables(variable?.valuesByMode);
        }
    }

    async function serialize(node) {
        const result = identity(node);
        for (const field of fields) {
            // Figma rejects property definitions on variants; their parent owns them.
            if (!(field in node) || (field === 'componentPropertyDefinitions' && node.parent?.type === 'COMPONENT_SET')) {
                continue;
            }
            const value = plain(node[field]);
            result[field] = value;
            await collectVariables(value);
            if (field.endsWith('StyleId') && value && value !== 'MIXED' && !referencedStyles.has(value)) {
                const style = await figma.getStyleByIdAsync(value);
                referencedStyles.set(value, style ? { name: style.name, type: style.type, remote: style.remote } : null);
            }
        }
        if (node.type === 'TEXT') {
            result.textSegments = node.getStyledTextSegments([ 'fontName', 'fontSize', 'lineHeight', 'letterSpacing' ]);
        }
        if (node.type === 'INSTANCE') {
            const main = await node.getMainComponentAsync();
            result.mainComponent = main ? { ...identity(main), parent: main.parent?.name, key: main.key, remote: main.remote } : null;
            result.overrides = node.overrides;
        }
        if ('children' in node) {
            result.children = [];
            for (const child of node.children) {
                result.children.push(await serialize(child));
            }
        }
        return result;
    }

    const node = await serialize(root);
    return {
        file: figma.root.name,
        page: page.name,
        date: new Date().toISOString(),
        captureContext: { editorType: figma.editorType, skipInvisibleInstanceChildren: figma.skipInvisibleInstanceChildren },
        sourceContext: [ { id: root.id, ancestors } ],
        nodes: [ node ],
        referencedVariables: Object.fromEntries(referencedVariables),
        referencedStyles: Object.fromEntries(referencedStyles),
    };
}
