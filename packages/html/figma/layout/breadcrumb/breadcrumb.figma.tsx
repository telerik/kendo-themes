import { Breadcrumb, BreadcrumbContainer, BreadcrumbItem, BreadcrumbItemText, BreadcrumbLink } from '../../../src/breadcrumb';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader } from '../../shared/layout';

const sizes = [
    { value: 'medium', label: 'Medium', baseLabel: 'Default' },
    { value: 'small', label: 'Small', baseLabel: 'Small' },
    { value: 'large', label: 'Large', baseLabel: 'Large' },
] as const;

const contents = [
    { label: 'Icon Text', caption: 'BreadCrumb Item - Icon Text' },
    { label: 'Icon', caption: 'BreadCrumb Item - Icon ' },
] as const;

type BreadcrumbStateName = 'Normal' | 'Hover' | 'Focus' | 'Disabled';
type BreadcrumbLinkStateProps = { hover?: boolean; focus?: boolean; disabled?: boolean };

const states: readonly { name: BreadcrumbStateName; props: BreadcrumbLinkStateProps }[] = [
    { name: 'Normal', props: {} },
    { name: 'Hover', props: { hover: true } },
    { name: 'Focus', props: { focus: true } },
    { name: 'Disabled', props: { disabled: true } },
];

type BreadcrumbIconName = 'star' | 'home' | 'reorder' | 'folder-up' | 'exe' | 'file-config' | 'chevron-right';

const hiddenDescription = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget. ';

type BreadcrumbPathItem = {
    icon: 'home' | 'reorder' | 'folder-up' | 'exe' | 'file-config';
    text: string;
    content: 'Icon' | 'Icon Text';
    root?: boolean;
    last?: boolean;
};

const breadcrumbPath: readonly BreadcrumbPathItem[] = [
    { icon: 'home', text: 'Item', content: 'Icon', root: true },
    { icon: 'reorder', text: 'Products', content: 'Icon Text' },
    { icon: 'folder-up', text: 'Computer', content: 'Icon Text' },
    { icon: 'exe', text: 'Gaming', content: 'Icon Text' },
    { icon: 'file-config', text: 'Keyboard', content: 'Icon Text', last: true },
];

function BreadcrumbIcon({
    icon,
    layerName,
    showProperty = false,
    className,
}: {
    icon: BreadcrumbIconName;
    layerName: string;
    showProperty?: boolean;
    className?: string;
}) {
    return (
        <Icon
            className={className}
            data-figma-name={layerName}
            data-figma-instance={icon}
            data-figma-instance-variant="Style=Outline"
            {...(showProperty ? { 'data-figma-bool': 'Show Icon Before' } : {})}
            icon={icon}
            variant="outline"
        />
    );
}

function BreadcrumbText({ text, visible }: { text: string; visible: boolean }) {
    return (
        <BreadcrumbItemText
            data-figma-name="Text"
            data-figma-bool="Show Text"
            {...(!visible ? { 'data-figma-hidden': '' } : {})}
        >
            <span data-figma-name="Item" data-figma-text="Text">{text}</span>
        </BreadcrumbItemText>
    );
}

function BreadcrumbItemExample({
    size,
    sizeLabel,
    content,
    state,
    stateProps,
    componentName = 'Breadcrumb Item',
    variant,
}: {
    size: typeof sizes[number]['value'];
    sizeLabel: typeof sizes[number]['label'];
    content: typeof contents[number]['label'];
    state: BreadcrumbStateName;
    stateProps: BreadcrumbLinkStateProps;
    componentName?: 'Breadcrumb Item' | '_Base Breadcrumb Item';
    variant?: string;
}) {
    const componentVariant = variant ?? `Size=${sizeLabel}, Content=${content}, State=${state}`;

    return (
        <div data-figma-component-part=".k-breadcrumb-item">
            <Breadcrumb size={size} collapsing="none">
                <BreadcrumbContainer collapsing="none">
                    <BreadcrumbItem
                        data-figma-component={componentName}
                        data-figma-variant={componentVariant}
                    >
                        <BreadcrumbLink
                            icon={content === 'Icon'}
                            icontext={content === 'Icon Text'}
                            {...stateProps}
                        >
                            <BreadcrumbIcon icon="star" layerName="Icon Before" showProperty />
                            <BreadcrumbText text="Item" visible={content === 'Icon Text'} />
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                </BreadcrumbContainer>
            </Breadcrumb>
        </div>
    );
}

function BreadcrumbExample({
    size,
}: {
    size: typeof sizes[number];
}) {
    return (
        <Breadcrumb
            data-figma-component="Breadcrumb"
            data-figma-variant={`Size=${size.label}`}
            size={size.value}
            collapsing="none"
        >
            <BreadcrumbContainer collapsing="none" data-figma-slot-inside="Breadcrumb Slot">
                {breadcrumbPath.map(({ icon, text, content, root, last }, index) => (
                    <BreadcrumbItem
                        key={`${size.label}-${text}`}
                        data-figma-instance="Breadcrumb Item"
                        data-figma-instance-variant={`Size=${size.label}, Content=${content}, State=Normal`}
                        root={root}
                        last={last}
                    >
                        <BreadcrumbLink
                            icon={content === 'Icon'}
                            icontext={content === 'Icon Text'}
                            root={root}
                            last={last}
                        >
                            <BreadcrumbIcon icon={icon} layerName="Icon Before" showProperty />
                            <BreadcrumbText text={text} visible={content === 'Icon Text'} />
                        </BreadcrumbLink>
                        {index < breadcrumbPath.length - 1 && (
                            <BreadcrumbIcon
                                icon="chevron-right"
                                layerName="Breadcrumb Delimiter"
                                className="k-breadcrumb-delimiter-icon"
                            />
                        )}
                    </BreadcrumbItem>
                ))}
            </BreadcrumbContainer>
        </Breadcrumb>
    );
}

export default function BreadcrumbFigmaPage() {
    return (
        <Page name="Breadcrumb page" gap={64}>
            <Column name="Header and separator" gap={32}>
                <PageHeader name="Figma Header" style={{ paddingBottom: 0, borderBottom: 0 }}>
                    <Column
                        name="Header Text"
                        gap={24}
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">Breadcrumb</h1>
                        <div data-figma-name="Link" data-figma-hidden="" aria-hidden="true">
                            <Icon icon="hyperlink-open" size="small" data-figma-name="Icon" />
                            <span data-figma-name="Label" data-figma-text="Documentation">Documentation</span>
                        </div>
                        <p data-figma-name="Description" data-figma-hidden="" aria-hidden="true">
                            {hiddenDescription}
                        </p>
                    </Column>
                </PageHeader>
                <Frame
                    name="Figma Separator"
                    data-figma-stroke="--kendo-color-border-alt 50%"
                    data-figma-stroke-weight="2"
                    data-figma-stretch=""
                    style={{ width: '100%', height: 2, background: 'var(--kendo-color-border-alt)', opacity: 0.5 }}
                />
            </Column>

            <ComponentSet name="_Base Breadcrumb Item" layout="row" gap={24}>
                {sizes.map(size => (
                    <Example key={size.value} label={size.baseLabel}>
                        <BreadcrumbItemExample
                            size={size.value}
                            sizeLabel={size.label}
                            content="Icon Text"
                            state="Normal"
                            stateProps={{}}
                            componentName="_Base Breadcrumb Item"
                            variant={`Size=${size.baseLabel}`}
                        />
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet name="Breadcrumb Item" layout="grid" columns={contents.length * states.length} gap={40}>
                {sizes.map(size => (
                    <Example
                        key={size.value}
                        label={size.label}
                        layout="grid"
                        columns="subgrid"
                        gap={24}
                    >
                        <LayoutGrid
                            name={`${size.label} content variants`}
                            columns="subgrid"
                            gap={40}
                            align="start"
                        >
                            {contents.map(content => (
                                <Example
                                    key={content.label}
                                    label={content.caption}
                                    layout="grid"
                                    columns="subgrid"
                                    columnSpan={states.length}
                                    gap={16}
                                >
                                    <LayoutGrid
                                        name={`${content.label} states`}
                                        columns="subgrid"
                                        gap={24}
                                        align="start"
                                        style={{ columnGap: 24 }}
                                    >
                                        {states.map(({ name, props }) => (
                                            <Example key={name} label={name}>
                                                <BreadcrumbItemExample
                                                    size={size.value}
                                                    sizeLabel={size.label}
                                                    content={content.label}
                                                    state={name}
                                                    stateProps={props}
                                                />
                                            </Example>
                                        ))}
                                    </LayoutGrid>
                                </Example>
                            ))}
                        </LayoutGrid>
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet name="Breadcrumb">
                {sizes.map(size => (
                    <Example key={size.value} label={size.label}>
                        <BreadcrumbExample size={size} />
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
