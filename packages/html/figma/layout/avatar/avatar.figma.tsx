import { Avatar } from '../../../src/avatar';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader } from '../../shared/layout';

const avatarImage = new URL('./avatar-image.png', import.meta.url).href;

const sizes = [
    { value: 'large', label: 'Large' },
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
] as const;

const shapes = [
    { value: 'none', label: 'Square' },
    { value: 'full', label: 'Circle' },
    { value: 'medium', label: 'Rounded' },
] as const;

const variants = [
    { fillMode: 'solid', fillLabel: 'Filled', type: 'image', content: 'Image', label: 'Image' },
    { fillMode: 'solid', fillLabel: 'Filled', type: 'text', content: 'Text', label: 'Text' },
    { fillMode: 'outline', fillLabel: 'Outlined', type: 'text', content: 'Text', label: 'Text Outline' },
    { fillMode: 'solid', fillLabel: 'Filled', type: 'icon', content: 'Icon', label: 'Icon' },
    { fillMode: 'outline', fillLabel: 'Outlined', type: 'icon', content: 'Icon', label: 'Icon Outline' },
] as const;

type AvatarType = typeof variants[number]['type'];

function AvatarIcon() {
    return (
        <Icon
            icon="user"
            data-figma-name="user"
            data-figma-instance="user"
            data-figma-instance-variant="Style=Outline"
            data-figma-instance-part="svg"
            data-figma-swap="Instance"
        />
    );
}

function HiddenAlternatives() {
    return (
        <>
            <span
                data-figma-name="Text"
                data-figma-text="Text"
                data-figma-hidden=""
                data-figma-preserve-hidden=""
                aria-hidden="true"
            >
                { 'Text ' }
            </span>
            <span data-figma-name="Icon" data-figma-hidden="" data-figma-preserve-hidden="" aria-hidden="true">
                <AvatarIcon />
            </span>
        </>
    );
}

function AvatarContent({
    type,
    smallSquareImage,
    includeAlternatives,
}: {
    type: AvatarType;
    smallSquareImage: boolean;
    includeAlternatives: boolean;
}) {
    if (type === 'image') {
        return (
            <>
                <img
                    src={avatarImage}
                    alt=""
                    data-figma-name="Image"
                    data-figma-sizing="fixed,fixed"
                    style={smallSquareImage ? { width: 16, height: 24 } : undefined}
                />
                {includeAlternatives && <HiddenAlternatives />}
            </>
        );
    }

    if (type === 'text') {
        return 'JS ';
    }

    return <AvatarIcon />;
}

function AvatarVariant({
    size,
    sizeLabel,
    rounded,
    shapeLabel,
    fillMode,
    fillLabel,
    content,
    type,
}: {
    size: typeof sizes[number]['value'];
    sizeLabel: typeof sizes[number]['label'];
    rounded: typeof shapes[number]['value'];
    shapeLabel: typeof shapes[number]['label'];
    fillMode: typeof variants[number]['fillMode'];
    fillLabel: typeof variants[number]['fillLabel'];
    content: typeof variants[number]['content'];
    type: AvatarType;
}) {
    const smallSquareImage = size === 'small' && rounded === 'none' && type === 'image';
    const includeAlternatives = size === 'medium' && rounded === 'full' && fillMode === 'solid' && type === 'image';

    return (
        <Avatar
            data-figma-component="Avatar"
            data-figma-variant={`Size=${sizeLabel}, Fill Mode=${fillLabel}, Shape=${shapeLabel}, Content=${content}`}
            size={size}
            rounded={rounded}
            fillMode={fillMode}
            themeColor={smallSquareImage ? 'base' : 'primary'}
            border={fillMode === 'outline'}
            type={type}
        >
            <AvatarContent
                type={type}
                smallSquareImage={smallSquareImage}
                includeAlternatives={includeAlternatives}
            />
        </Avatar>
    );
}

export default function AvatarFigmaPage() {
    return (
        <Page name="Avatar page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader name="Figma Header" gap={64} style={{ paddingBottom: 0, borderBottom: 0 }}>
                    <Frame
                        name="components-avatar-schematic"
                        align="center"
                        aria-hidden="true"
                        data-figma-fill="--kendo-color-base"
                        style={{
                            width: 496.923,
                            height: 266,
                            boxSizing: 'border-box',
                            padding: 14.615,
                            borderRadius: 24,
                            background: 'var(--kendo-color-base)',
                            justifyContent: 'center',
                        }}
                    />
                    <Column
                        name="Header Text"
                        gap={24}
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">Avatar</h1>
                        <a
                            data-figma-name="Documentation"
                            href="https://www.telerik.com/kendo-react-ui/components/layout/avatar"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                width: 'fit-content',
                                textDecoration: 'underline',
                            }}
                        >
                            <Icon icon="hyperlink-open" size="small" data-figma-name="Icon" />
                            <span data-figma-name="Label" data-figma-text="Documentation">
                                Documentation
                            </span>
                        </a>
                        <p data-figma-name="Description">
                            Avatars are user interface (UI) elements that display textual or visual content to represent a user's identity.
                        </p>
                    </Column>
                </PageHeader>
                <Frame
                    name="Figma Separator"
                    data-figma-instance="Figma Separator"
                    data-figma-stroke="--kendo-color-border-alt 50%"
                    data-figma-stroke-weight="2"
                    data-figma-stretch=""
                    style={{
                        width: '100%',
                        height: 2,
                        background: 'var(--kendo-color-border-alt)',
                        opacity: 0.5,
                    }}
                />
            </Column>

            <ComponentSet name="Avatar" layout="column" gap={32} padding={24}>
                {sizes.map(size => (
                    <Example key={size.value} label={size.label} gap={16}>
                        <LayoutGrid
                            name={`${size.label} shape variants`}
                            columns={3}
                            gap={32}
                            align="start"
                        >
                            {shapes.map(shape => (
                                <Example key={shape.value} label={shape.label} gap={16}>
                                    <Column name={`${size.label} ${shape.label} variants`} gap={16}>
                                        {variants.map(variant => (
                                            <Example key={`${variant.fillMode}-${variant.type}`} label={variant.label}>
                                                <AvatarVariant
                                                    size={size.value}
                                                    sizeLabel={size.label}
                                                    rounded={shape.value}
                                                    shapeLabel={shape.label}
                                                    fillMode={variant.fillMode}
                                                    fillLabel={variant.fillLabel}
                                                    content={variant.content}
                                                    type={variant.type}
                                                />
                                            </Example>
                                        ))}
                                    </Column>
                                </Example>
                            ))}
                        </LayoutGrid>
                    </Example>
                ))}
            </ComponentSet>

            <Column name="Avatar base examples" gap={16}>
                <Example label="_Base Avatar">
                    <Avatar
                        data-figma-name="_Base Avatar"
                        data-figma-component="_Base Avatar"
                        data-figma-variant=""
                        size="medium"
                        rounded="full"
                        fillMode="solid"
                        themeColor="primary"
                        type="image"
                    >
                        <img
                            src={avatarImage}
                            alt=""
                            data-figma-name="Image"
                            data-figma-sizing="fixed,fixed"
                        />
                        <HiddenAlternatives />
                    </Avatar>
                </Example>
            </Column>
        </Page>
    );
}
