import './loader.css';
import { Loader, LoaderContainer } from '../../../src/loader';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader } from '../../shared/layout';

const types = [
    { label: 'Pulsing', animation: 'pulsing' },
    { label: 'Infinite', animation: 'infinite-spinner' },
    { label: 'Converging', animation: 'converging-spinner' },
] as const;

const sizes = [
    { label: 'Small', value: 'small' },
    { label: 'Regular', value: 'medium' },
    { label: 'Large', value: 'large' },
] as const;

const positions = [ 'Top', 'Start', 'End' ] as const;

const variantName = (
    type: (typeof types)[number],
    size: (typeof sizes)[number],
    position: string,
    container: boolean,
    label: boolean,
) => `Type=${type.label}, Size=${size.label}, Position=${position}, Container=${container}, Loader Label=${label}`;

function LoaderVariants() {
    return (
        <ComponentSet name="Loader" layout="column" gap={48} padding={24}>
            {types.map((type) => (
                <Frame key={type.label} name={`Type=${type.label}`} layout="column" gap={24}>
                    <LayoutGrid name={`${type.label} size variants`} columns={3} gap={32} align="start">
                        {sizes.map((size) => (
                            <Frame key={size.label} name={`Size=${size.label}`} layout="column" gap={20}>
                                <Example label={`Size=${size.label}, Loader Label=false`} gap={12}>
                                    <Loader
                                        data-figma-name="Loader"
                                        data-figma-component="Loader"
                                        data-figma-variant={variantName(type, size, 'N/A', false, false)}
                                        size={size.value}
                                        animation={type.animation}
                                    />
                                </Example>

                                <Frame
                                    name="Loader Label=true / Container=false"
                                    layout="column"
                                    gap={12}
                                >
                                    {positions.map((position) => {
                                        const variant = variantName(type, size, position, false, true);
                                        const loader = (
                                            <Loader
                                                key="loader"
                                                data-figma-name="Loader"
                                                data-figma-instance="Loader"
                                                data-figma-instance-variant={variantName(type, size, 'N/A', false, false)}
                                                size={size.value}
                                                animation={type.animation}
                                            />
                                        );
                                        const label = (
                                            <span key="label" className="k-loader-container-label" data-figma-name="Loading">
                                                Loading
                                            </span>
                                        );
                                        const children = position === 'End' ? [ label, loader ] : [ loader, label ];

                                        return (
                                            <Example key={position} label={`Position=${position}`} gap={12}>
                                                <div
                                                    data-figma-name="Loader"
                                                    data-figma-component="Loader"
                                                    data-figma-variant={variant}
                                                    style={{
                                                        display: 'inline-flex',
                                                        flexDirection: position === 'Top' ? 'column' : 'row',
                                                        alignItems: 'center',
                                                        gap: 4,
                                                    }}
                                                >
                                                    {children}
                                                </div>
                                            </Example>
                                        );
                                    })}
                                </Frame>

                                <Frame
                                    name="Loader Label=true / Container=true"
                                    layout="column"
                                    gap={12}
                                >
                                    {positions.map((position) => {
                                        const variant = variantName(type, size, position, true, true);
                                        return (
                                            <Example key={position} label={`Position=${position}`} gap={12}>
                                                <LoaderContainer
                                                    data-figma-name="Loader"
                                                    data-figma-component="Loader"
                                                    data-figma-variant={variant}
                                                    aria-label="Loading"
                                                    size={size.value}
                                                    loaderType={type.animation}
                                                    position={position === 'Top' ? 'top' : position === 'Start' ? 'start' : 'end'}
                                                    panel
                                                    style={{ position: 'relative', inset: 'auto', width: 'max-content', height: 'auto' }}
                                                />
                                            </Example>
                                        );
                                    })}
                                </Frame>
                            </Frame>
                        ))}
                    </LayoutGrid>
                </Frame>
            ))}
        </ComponentSet>
    );
}

function LoaderBases() {
    return (
        <Frame name="Loader base examples" layout="row" gap={32} align="start">
            {types.map((type) => {
                const variantType = type.label === 'Infinite' ? 'Infinite Spinner'
                    : type.label === 'Converging' ? 'Converging Spinner'
                        : type.label;
                return (
                    <Example key={type.label} label={`_Base Loader / ${variantType}`} gap={12}>
                        <Loader
                            data-figma-name="_Base Loader"
                            data-figma-component="_Base Loader"
                            data-figma-variant={`Type=${variantType}`}
                            size="medium"
                            animation={type.animation}
                            style={{ padding: 0 }}
                        />
                    </Example>
                );
            })}
        </Frame>
    );
}

export default function LoaderFigmaPage() {
    return (
        <Page name="Loader page" gap={64}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    data-figma-sizing="hug,hug"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Frame
                        name="components-loader-schematic"
                        aria-hidden="true"
                        data-figma-fill="--kendo-color-base"
                        data-figma-sizing="fixed,fixed"
                        style={{
                            width: 496.923,
                            height: 266,
                            borderRadius: 24,
                            background: 'var(--kendo-color-base)',
                        }}
                    />
                    <Column
                        name="Header Text"
                        data-figma-color="--kendo-color-on-app-surface"
                        data-figma-sizing="fixed,hug"
                        gap={24}
                        style={{
                            width: 1050,
                            fontFamily: 'Roboto, Inter, system-ui, sans-serif',
                            color: 'var(--kendo-color-on-app-surface)',
                        }}
                    >
                        <h1 data-figma-name="Title">Loader</h1>
                        <div
                            data-figma-name="Documentation"
                            data-figma-color="--kendo-color-secondary"
                            data-figma-sizing="hug,hug"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                height: 28,
                                width: 'fit-content',
                                fontSize: 20,
                                lineHeight: 1.42,
                                textTransform: 'uppercase',
                                textDecoration: 'underline',
                                color: 'var(--kendo-color-secondary)',
                            }}
                        >
                            <svg
                                data-figma-name="Icon"
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                style={{
                                    width: 24,
                                    height: 24,
                                    fill: 'none',
                                    stroke: 'currentColor',
                                    strokeWidth: 1.5,
                                }}
                            >
                                <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                            </svg>
                            <span data-figma-name="Label" data-figma-text="DOCUMENTATION">
                                Documentation
                            </span>
                        </div>
                        <p data-figma-name="Description">
                            Loaders are animated UI elements indicating that a page, section, or action is loading.
                        </p>
                    </Column>
                </PageHeader>
                <Frame
                    name="Figma Separator"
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

            <Column name="Loader examples" gap={64} align="start">
                <Frame
                    name="Base Components Title"
                    layout="row"
                    gap={16}
                    align="center"
                    data-figma-color="--kendo-color-subtle"
                    data-figma-sizing="hug,hug"
                    style={{
                        fontFamily: 'Roboto, Inter, system-ui, sans-serif',
                        fontSize: 30,
                        fontWeight: 400,
                        lineHeight: 1.4,
                        textTransform: 'uppercase',
                        color: 'var(--kendo-color-subtle)',
                    }}
                >
                    <svg
                        data-figma-name="Icon"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        style={{
                            width: 22,
                            height: 22,
                            fill: 'none',
                            stroke: 'currentColor',
                            strokeWidth: 1.5,
                        }}
                    >
                        <path d="M12 3l4 4-4 4-4-4zM12 13l4 4-4 4-4-4zM3 12l4-4 4 4-4 4zM13 12l4-4 4 4-4 4z" />
                    </svg>
                    <span data-figma-name="Title">Base Components</span>
                </Frame>
                <LoaderBases />
                <LoaderVariants />
            </Column>
        </Page>
    );
}
