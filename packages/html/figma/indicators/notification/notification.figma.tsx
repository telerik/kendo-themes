import { Icon } from '../../../src/icon';
import { Notification, NotificationAction } from '../../../src/notification';
import type { KendoNotificationProps } from '../../../src/notification';
import { Column, ComponentSet, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import './notification.css';

const description = "Notifications are UI elements for displaying important information related to a user's actions or the system they are using.";
const documentationUrl = 'https://www.telerik.com/kendo-react-ui/components/notifications/';
const themeColors: { value: KendoNotificationProps['themeColor']; label: string }[] = [
    { value: 'base', label: 'Base' },
    { value: 'success', label: 'Success' },
    { value: 'error', label: 'Error' },
    { value: 'warning', label: 'Warning' },
    { value: 'info', label: 'Info' },
    { value: 'primary', label: 'Primary' },
    { value: 'secondary', label: 'Secondary' },
    { value: 'tertiary', label: 'Tertiary' },
    { value: 'inverse', label: 'Inverse' },
    { value: undefined, label: 'Undefined' },
];

const columns = [
    { label: 'Non-Closable', iconBefore: false, closable: false },
    { label: 'Closable', iconBefore: false, closable: true },
    { label: 'Icon Before', iconBefore: true, closable: false },
    { label: 'Closable With Icon Before', iconBefore: true, closable: true },
];

function renderNotification(
    themeColor: KendoNotificationProps['themeColor'],
    colorLabel: string,
    column: typeof columns[number]
) {
    const iconLabel = column.iconBefore ? 'Icon Before' : 'No Icon Before';
    const closeLabel = column.closable ? 'Closable' : 'Non-Closable';
    const variant = `Theme Color=${colorLabel}, Icon Before=${iconLabel}, Close Icon=${closeLabel}`;

    return (
        <Notification
            key={variant}
            themeColor={themeColor}
            icon="x"
            text="Notification"
            closable={column.closable}
            actions={<NotificationAction type="close" />}
            data-figma-component="Notification"
            data-figma-variant={variant}
        />
    );
}

export default function NotificationFigmaPage() {
    return (
        <Page name="Notification page" gap={168} padding={128} style={{ width: 1866, boxSizing: 'border-box' }}>
            <PageHeader
                name="Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="start">
                        <Frame
                            name="components-notification-schematic"
                            data-figma-fill="--kendo-color-base"
                            data-figma-sizing="fixed,fixed"
                            style={{
                                width: 496.923,
                                height: 266,
                                boxSizing: 'border-box',
                                borderRadius: 24,
                                background: 'var(--kendo-color-base)',
                            }}
                        />
                        <Column
                            name="Header Text"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1 data-figma-name="Title">Notification</h1>
                            <a data-figma-name="Documentation" href={documentationUrl}>
                                <Icon icon="hyperlink-open" data-figma-name="Icon" />
                                <span data-figma-name="Label" data-figma-text="Documentation">
                                    Documentation
                                </span>
                            </a>
                            <p data-figma-name="Description">{description}</p>
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        data-figma-stroke="--kendo-color-border-alt 50%"
                        data-figma-stroke-weight="2"
                        data-figma-stretch
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                            opacity: 0.5,
                        }}
                    />
                </Column>
            </PageHeader>

            <ComponentSet name="Notification" layout="column" gap={16} padding={20}>
                <LayoutGrid
                    name="Notification variants"
                    columns={5}
                    gap={12}
                    align="center"
                    style={{ justifyItems: 'start' }}
                >
                    <div data-figma-name="Theme Color">Theme Color</div>
                    {columns.map(column => (
                        <div key={column.label} data-figma-name={column.label}>
                            {column.label}
                        </div>
                    ))}
                    {themeColors.flatMap(({ value: themeColor, label: colorLabel }) => [
                        <div key={`${colorLabel}-label`} data-figma-name={colorLabel}>
                            {colorLabel}
                        </div>,
                        ...columns.map(column => renderNotification(themeColor, colorLabel, column)),
                    ])}
                </LayoutGrid>
            </ComponentSet>
        </Page>
    );
}
