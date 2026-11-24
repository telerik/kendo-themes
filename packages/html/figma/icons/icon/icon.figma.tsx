import { Icon } from '../../../src/icon';
import { ComponentSet, LayoutGrid, Page, Row } from '../../shared/layout';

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
] as const;

const styles = [
    { value: 'outline', label: 'Outline' },
    { value: 'solid', label: 'Solid' },
] as const;

export default function IconPage() {
    return (
        <Page name="Icon" padding={48}>
            <LayoutGrid name="Icon components" columns={5} gap={24} align="start">
                {icons.map(icon => (
                    <ComponentSet key={icon} name={icon} padding={16}>
                        <Row name={`${icon} styles`} gap={16}>
                            {styles.map(({ value, label }) => (
                                <Icon
                                    key={`${icon}-${value}`}
                                    data-figma-component={icon}
                                    data-figma-variant={`Style=${label}`}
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
