import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react';
import './layout.css';

type Layout = 'row' | 'column' | 'grid';

export interface FrameProps extends ComponentPropsWithRef<'div'> {
    name?: string;
    layout?: Layout;
    columns?: number | 'subgrid';
    columnSpan?: number;
    gap?: number;
    padding?: number;
    align?: CSSProperties['alignItems'];
}

export function Frame({
    name,
    layout = 'column',
    columns = 1,
    columnSpan,
    gap = 32,
    padding,
    align = 'start',
    className = '',
    style,
    children,
    ...attributes
}: FrameProps) {
    const layoutStyle: CSSProperties = layout === 'grid'
        ? columns === 'subgrid'
            ? {
                display: 'grid',
                gridTemplateColumns: 'subgrid',
                gridColumn: '1 / -1',
                width: 'auto',
            }
            : { display: 'grid', gridTemplateColumns: `repeat(${columns}, max-content)` }
        : { display: 'flex', flexDirection: layout };

    return (
        <div
            {...attributes}
            className={`layout-frame ${className}`.trim()}
            data-figma-name={name}
            data-layout={layout}
            style={{
                ...layoutStyle,
                ...(columnSpan === undefined ? {} : { gridColumn: `span ${columnSpan}` }),
                gap,
                padding,
                alignItems: align,
                ...(layout === 'grid' && columns === 'subgrid' ? { columnGap: 'normal' } : {}),
                ...style,
            }}
        >
            {children}
        </div>
    );
}

type DirectionalProps = Omit<FrameProps, 'layout'>;

export function Row(props: DirectionalProps) {
    return <Frame {...props} layout="row" />;
}

export function Column(props: DirectionalProps) {
    return <Frame {...props} layout="column" />;
}

export function LayoutGrid(props: DirectionalProps) {
    return <Frame {...props} layout="grid" />;
}

export function Page({ padding = 96, className = '', ...props }: DirectionalProps) {
    return <Column {...props} padding={padding} className={`layout-page ${className}`.trim()} />;
}

export function PageHeader({ className = '', ...props }: DirectionalProps) {
    return <Row {...props} className={`layout-page-header ${className}`.trim()} data-figma-page-header="" />;
}

interface ExampleProps extends Omit<FrameProps, 'name'> {
    label: string;
}

export function Example({ label, layout = 'column', gap = 12, children, ...props }: ExampleProps) {
    return (
        <Frame {...props} name={label} layout={layout} gap={gap} data-figma-example="">
            <div
                className="layout-caption"
                data-figma-name={label}
                style={layout === 'grid' ? { gridColumn: '1 / -1' } : undefined}
            >
                {label}
            </div>
            {children}
        </Frame>
    );
}

interface ComponentSetProps extends FrameProps {
    name: string;
    label?: string;
    leadingContent?: ReactNode;
}

export function ComponentSet({
    name,
    label = name,
    padding = 24,
    className = '',
    leadingContent,
    ...props
}: ComponentSetProps) {
    const set = (
        <Frame
            {...props}
            name={name}
            data-figma-set={name}
            padding={padding}
            className={`layout-set ${className}`.trim()}
        />
    );

    return (
        <Column name={`${name} presentation`} gap={16}>
            <div className="layout-set-title" data-figma-preview-only="">{label}</div>
            {leadingContent
                ? (
                    <Row name={`${name} set group`} gap={16} align="start">
                        <div style={{ paddingTop: padding + 1 }}>{leadingContent}</div>
                        {set}
                    </Row>
                )
                : set}
        </Column>
    );
}
