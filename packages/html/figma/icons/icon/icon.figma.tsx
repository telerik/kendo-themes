import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const icons = [
    'star',
    'sparkles',
    'heart',
    'check',
    'minus',
    'x',
    'plus',
    'chevron-down',
    'search',
    'map-marker-target',
    'x-circle',
    'more-vertical',
    'user',
    'envelope',
    'paste-sparkle',
    'menu',
    'bell',
    'home',
    'reorder',
    'folder-up',
    'exe',
    'file-config',
    'chevron-right',
    'chevron-left',
    'caret-alt-right',
    'cancel',
    'insert-middle',
] as const;

const styles = [
    { value: 'outline', label: 'Outline' },
    { value: 'solid', label: 'Solid' },
] as const;

export default function IconPage() {
    return (
        <Page name="Icon" padding={48}>
            <PageHeader name="Header" gap={64}>
                <Frame
                    name="Icon illustration"
                    align="center"
                    style={{ width: 497, height: 266, borderRadius: 24, background: 'var(--kendo-color-base)', justifyContent: 'center' }}
                >
                    <Icon icon="star" size="xxxlarge" />
                </Frame>
                <Column name="Header text" gap={24} style={{ maxWidth: 1050 }}>
                    <h1>Icon</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/common/svgicon">Documentation</a>
                    <p>Icons represent actions, objects, and states with scalable vector graphics.</p>
                </Column>
            </PageHeader>
            <LayoutGrid name="Icon components" columns={5} gap={24} align="start">
                {icons.map(icon => (
                    <ComponentSet key={icon} name={icon} padding={16}>
                        <Row name={`${icon} styles`} gap={16}>
                            {styles.map(({ value, label }) => (
                                <Icon
                                    key={`${icon}-${value}`}
                                    data-figma-component={icon}
                                    data-figma-variant={`Style=${label}`}
                                    data-figma-component-part="svg"
                                    icon={icon}
                                    variant={value}
                                />
                            ))}
                        </Row>
                    </ComponentSet>
                ))}
            </LayoutGrid>
        </Page>
    );
}
