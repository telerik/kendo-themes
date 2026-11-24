import { useLayoutEffect, useRef, useState } from 'react';
import { Icon } from '../../../src/icon';
import { Menu } from '../../../src/menu/menu.spec';
import { MenuItem } from '../../../src/menu/menu-item.spec';
import { MenuList } from '../../../src/menu/menu-list.spec';
import { MenuListItem } from '../../../src/menu/menu-list-item.spec';
import { Popup } from '../../../src/popup';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';
import './menu.css';

const sizes = [
    [ 'medium', 'Medium' ],
    [ 'small', 'Small' ],
    [ 'large', 'Large' ],
] as const;

const linkStates = [ 'Normal', 'Hover', 'Active', 'Selected', 'Focus', 'Disabled' ] as const;
const itemStates = [ 'Normal', 'Hover', 'Active', 'Focus', 'Focus Active', 'Disabled' ] as const;

function stateProps(state: string) {
    return {
        hover: state === 'Hover',
        active: state === 'Active' || state === 'Focus Active',
        focus: state === 'Focus' || state === 'Focus Active',
        selected: state === 'Selected',
        disabled: state === 'Disabled',
    };
}

function contextShortcut() {
    return (
        <kbd
            data-figma-name="Context Frame"
            data-figma-hidden=""
            aria-hidden="true"
        >
            ⌘C
        </kbd>
    );
}

function itemActions() {
    return (
        <>
            {contextShortcut()}
            <Icon data-figma-name="Icon After" icon="chevron-right" size="small" />
        </>
    );
}

function popupItem(text: string, state = 'Normal', controlsId?: string, popup?: React.JSX.Element) {
    return (
        <MenuListItem
            key={`${text}-${state}`}
            data-figma-name="Menu Item"
            data-figma-instance="Menu Item"
            data-figma-instance-variant={`Size=Medium, State=${state}`}
            text={text}
            icon="clipboard"
            aria-haspopup="menu"
            aria-expanded={controlsId ? 'true' : 'false'}
            aria-controls={controlsId}
            popup={popup}
            actions={itemActions()}
            {...stateProps(state)}
        />
    );
}

function submenu(orientation: 'Horizontal' | 'Vertical') {
    const rootId = `menu-${orientation.toLowerCase()}`;
    const level1Id = `${rootId}-submenu-level-1`;
    const level2Id = `${rootId}-submenu-level-2`;
    const nestedSubmenu = (
        <Popup
            className="k-menu-popup"
            containerClassName="k-animation-container-relative"
            animationStyle={{ width: 142 }}
            data-figma-name="Submenu Level 2"
        >
            <MenuList
                id={level2Id}
                size="medium"
                data-figma-name="Submenu Level 2"
                data-figma-slot="Submenu Level 2"
            >
                {popupItem('Item 1.2.1')}
                {popupItem('Item 1.2.2', 'Hover')}
                {popupItem('Item 1.2.3')}
            </MenuList>
        </Popup>
    );

    return (
        <Popup
            className="k-menu-popup"
            containerClassName="k-animation-container-relative"
            animationStyle={{ width: 142 }}
            data-figma-name="Submenu Level 1"
        >
            <MenuList
                id={level1Id}
                size="medium"
                data-figma-name="Submenu Level 1"
                data-figma-slot="Submenu Level 1"
            >
                {popupItem('Item 1.1')}
                {popupItem('Item 1.2', 'Active', level2Id, nestedSubmenu)}
                {popupItem('Item 1.3')}
            </MenuList>
        </Popup>
    );
}

function menuExample(
    orientation: 'horizontal' | 'vertical',
    expanded: boolean,
    width: number,
    height: number,
) {
    const orientationLabel = orientation === 'horizontal' ? 'Horizontal' : 'Vertical';
    const state = expanded ? 'Expanded' : 'Normal';
    const rootId = `menu-${orientation}`;
    const level1Id = `${rootId}-submenu-level-1`;
    const popup = expanded ? submenu(orientationLabel) : undefined;
    const menu = (
        <Menu
            data-figma-name="Menu"
            orientation={orientation}
            size="medium"
            contextMenu={false}
            scrollable
            scrollButtonsPosition="around"
            wrapperStyles={{ width, height }}
            style={{ width, height, flex: 'none' }}
            popup={popup}
        >
            <MenuItem
                id={`${rootId}-trigger`}
                data-figma-name="Menu Link"
                data-figma-instance="Menu Link"
                data-figma-instance-variant="Orientation=Horizontal, State=Selected"
                text="Menu Link 1"
                icon="folder"
                showArrow
                arrowIconName={orientation === 'horizontal' ? 'chevron-down' : 'chevron-right'}
                expanded={expanded}
                aria-controls={expanded ? level1Id : undefined}
                selected
            />
            <MenuItem
                data-figma-name="Menu Link"
                data-figma-instance="Menu Link"
                data-figma-instance-variant="Orientation=Horizontal, State=Normal"
                text={expanded ? 'Menu Item 2' : 'Menu Link 2'}
                icon="folder"
                showArrow
                arrowIconName={orientation === 'horizontal' ? 'chevron-down' : 'chevron-right'}
            />
        </Menu>
    );
    const composition = expanded && orientation === 'vertical'
        ? <Row name="Expanded vertical Menu composition" gap={0} align="start">{menu}</Row>
        : <Column
            name={`${expanded ? 'Expanded ' : ''}${orientationLabel} Menu composition`}
            gap={0}
            align="start"
        >
            {menu}
        </Column>;

    return (
        <Example
            key={`${orientationLabel}-${state}`}
            label={`Menu / ${orientationLabel} / ${expanded ? 'Expanded' : 'Collapsed'}`}
            data-figma-component="Menu"
            data-figma-variant={`Orientation=${orientationLabel}, State=${state}`}
        >
            {composition}
        </Example>
    );
}

function menuLinkVariant(orientation: 'horizontal' | 'vertical', state: typeof linkStates[number]) {
    const orientationLabel = orientation === 'horizontal' ? 'Horizontal' : 'Vertical';
    return (
        <Example
            key={`${orientationLabel}-${state}`}
            label={`Menu Link / ${orientationLabel} / ${state}`}
            data-figma-component="Menu Link"
            data-figma-variant={`Orientation=${orientationLabel}, State=${state}`}
        >
            <Menu
                data-figma-name="Menu Link"
                orientation={orientation}
                size="medium"
                contextMenu={false}
                style={{ width: 145 }}
            >
                <MenuItem
                    data-figma-name="Menu Link"
                    text="Menu Link"
                    icon="folder"
                    showArrow
                    arrowIconName={orientation === 'horizontal' ? 'chevron-down' : 'chevron-right'}
                    {...stateProps(state)}
                />
            </Menu>
        </Example>
    );
}

function menuItemVariant(size: typeof sizes[number][0], sizeLabel: string, state: typeof itemStates[number]) {
    return (
        <Example
            key={`${sizeLabel}-${state}`}
            label={`Menu Item / ${sizeLabel} / ${state}`}
            data-figma-component="Menu Item"
            data-figma-component-part=".k-menu-item"
            data-figma-variant={`Size=${sizeLabel}, State=${state}`}
        >
            <Popup
                className="k-menu-popup"
                containerClassName="k-animation-container-relative"
                animationStyle={{ width: 218 }}
            >
                <MenuList size={size}>
                    <MenuListItem
                        data-figma-name="Menu Item"
                        text="Menu Item"
                        icon="clipboard"
                        aria-haspopup="menu"
                        aria-expanded="false"
                        actions={itemActions()}
                        {...stateProps(state)}
                    />
                </MenuList>
            </Popup>
        </Example>
    );
}

function menuPopupVariant(size: typeof sizes[number][0], sizeLabel: string) {
    const width = sizeLabel === 'Large' ? 146 : 142;
    return (
        <Example
            key={sizeLabel}
            label={`Menu Popup / ${sizeLabel}`}
            data-figma-component="Menu Popup"
            data-figma-component-part=".k-menu-popup"
            data-figma-variant={`Size=${sizeLabel}`}
        >
            <Popup
                className="k-menu-popup"
                containerClassName="k-animation-container-relative"
                animationStyle={{ width }}
                data-figma-name="Menu Popup"
            >
                <MenuList
                    size={size}
                    data-figma-name="Menu Popup Slot"
                    data-figma-slot="Menu Popup Slot"
                >
                    {Array.from({ length: 3 }, (_, index) => (
                        <MenuListItem
                            key={index}
                            data-figma-name="Menu Item"
                            data-figma-instance="Menu Item"
                            data-figma-instance-variant={`Size=${sizeLabel}, State=Normal`}
                            text="Menu Item"
                            icon="clipboard"
                            aria-haspopup="menu"
                            aria-expanded="false"
                            actions={itemActions()}
                        />
                    ))}
                </MenuList>
            </Popup>
        </Example>
    );
}

function baseMenuLink() {
    return (
        <Example
            label="_Base Menu Link"
            data-figma-component="_Base Menu Link"
        >
            <Menu
                data-figma-name="Menu Link"
                orientation="horizontal"
                size="medium"
                contextMenu={false}
                style={{ width: 'max-content' }}
            >
                <MenuItem
                    data-figma-name="Menu Link"
                    text="Menu Link"
                    icon="folder"
                    showArrow
                    arrowIconName="chevron-down"
                />
            </Menu>
        </Example>
    );
}

function baseMenuItem(size: typeof sizes[number][0], sizeLabel: string) {
    const width = sizeLabel === 'Large' ? 199 : 183;
    return (
        <Example
            key={sizeLabel}
            label={sizeLabel}
            data-figma-component="_Base Menu Item"
            data-figma-component-part=".k-menu-item"
            data-figma-variant={`Size=${sizeLabel}`}
        >
            <Popup
                className="k-menu-popup"
                containerClassName="k-animation-container-relative"
                animationStyle={{ width: width + 18 }}
            >
                <MenuList size={size}>
                    <MenuListItem
                        data-figma-name="Menu Item"
                        text="Menu Item"
                        icon="clipboard"
                        aria-haspopup="menu"
                        aria-expanded="false"
                        actions={itemActions()}
                    />
                </MenuList>
            </Popup>
        </Example>
    );
}

export default function MenuLayout() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [positioningError, setPositioningError] = useState<Error | null>(null);

    useLayoutEffect(() => {
        const page = pageRef.current;
        if (!page) {
            throw new Error('Menu popup positioning requires its mounted page');
        }
        const root = page;
        const doc = root.ownerDocument;
        const browser = doc.defaultView;
        if (!browser) {
            throw new Error('Menu popup positioning requires a browser window');
        }
        const view = browser;
        let disposed = false;
        let failed = false;
        let frame: number | undefined;
        let positioned = false;
        const originals = new Map<HTMLElement, Map<string, { value: string; priority: string }>>();
        const writtenStyles = new Map<HTMLElement, string | null>();

        function write(node: HTMLElement, property: string, value: string | null) {
            let properties = originals.get(node);
            if (!properties) {
                properties = new Map();
                originals.set(node, properties);
            }
            if (!properties.has(property)) {
                properties.set(property, {
                    value: node.style.getPropertyValue(property),
                    priority: node.style.getPropertyPriority(property),
                });
            }
            const original = properties.get(property);
            const nextValue = value ?? original?.value ?? '';
            const nextPriority = value === null ? original?.priority ?? '' : '';
            if (node.style.getPropertyValue(property) !== nextValue ||
                node.style.getPropertyPriority(property) !== nextPriority) {
                if (nextValue) {
                    node.style.setProperty(property, nextValue, nextPriority);
                } else {
                    node.style.removeProperty(property);
                }
            }
            writtenStyles.set(node, node.getAttribute('style'));
        }

        function examples() {
            const result = [...root.querySelectorAll<HTMLElement>(
                '[data-figma-component="Menu"][data-figma-variant$="State=Expanded"]',
            )];
            if (result.length !== 2) {
                throw new Error('Menu positioning requires both expanded orientation examples');
            }
            return result.map(example => {
                const caption = example.querySelector<HTMLElement>(':scope > .layout-caption');
                const composition = example.querySelector<HTMLElement>(':scope > .layout-frame');
                const level1 = example.querySelector<HTMLUListElement>('ul[id$="submenu-level-1"]');
                const level2 = example.querySelector<HTMLUListElement>('ul[id$="submenu-level-2"]');
                const container = level2?.closest<HTMLElement>('.k-animation-container');
                const popup = container?.querySelector<HTMLElement>('.k-popup');
                if (!caption || !composition || !level1 || !level2 || !container || !popup) {
                    throw new Error('Expanded Menu examples require both native submenu popups and their layout frame');
                }
                return { example, caption, composition, level1, level2, container, popup };
            });
        }

        function reservePopupExtent() {
            const pageBounds = root.getBoundingClientRect();
            const scaleX = pageBounds.width / root.offsetWidth;
            const scaleY = pageBounds.height / root.offsetHeight;
            if (![scaleX, scaleY].every(scale => Number.isFinite(scale) && scale > 0)) {
                throw new Error('Menu popup positioning requires a measurable page scale');
            }
            examples().forEach(({ example, caption, composition, container, popup }) => {
                const captionBounds = caption.getBoundingClientRect();
                const compositionBounds = composition.getBoundingClientRect();
                const containerBounds = container.getBoundingClientRect();
                const popupBounds = popup.getBoundingClientRect();
                const contentRight = Math.max(captionBounds.right, compositionBounds.right);
                const popupRight = Math.max(containerBounds.right, popupBounds.right);
                const popupBottom = Math.max(containerBounds.bottom, popupBounds.bottom);
                const right = Math.max(0, (popupRight - contentRight) / scaleX);
                const bottom = Math.max(0, (popupBottom - compositionBounds.bottom) / scaleY);
                write(example, 'padding-right', right ? `${Math.ceil((right + 1) * 100) / 100}px` : null);
                write(example, 'padding-bottom', bottom ? `${Math.ceil((bottom + 1) * 100) / 100}px` : null);
            });
        }

        function fail(error: unknown) {
            if (!disposed) {
                failed = true;
                root.dataset.figmaReady = 'error';
                setPositioningError(error instanceof Error ? error : new Error(String(error)));
            }
        }

        function position() {
            const pendingStyles = [...doc.querySelectorAll<HTMLLinkElement>('link[rel~="stylesheet"][href]')]
                .some(link => !link.disabled && (!link.media || view.matchMedia(link.media).matches) &&
                    (!link.sheet || link.sheet.href !== link.href));
            if (disposed || failed || pendingStyles || doc.fonts.status !== 'loaded' ||
                !root.getBoundingClientRect().width) {
                return;
            }
            try {
                reservePopupExtent();
                if (doc.fonts.status === 'loaded') {
                    positioned = true;
                    root.dataset.figmaReady = 'true';
                } else {
                    root.dataset.figmaReady = positioned ? 'false' : 'pending';
                }
            } catch (error) {
                fail(error);
            }
        }

        function schedule() {
            if (disposed || failed) {
                return;
            }
            root.dataset.figmaReady = positioned ? 'false' : 'pending';
            if (frame === undefined) {
                frame = view.requestAnimationFrame(() => {
                    frame = undefined;
                    position();
                });
            }
        }

        const observed = new Set<Element>();
        const resize = new ResizeObserver(schedule);
        function observeGeometry() {
            const targets = new Set<Element>([root]);
            examples().forEach(({ example, caption, composition, level1, level2, container, popup }) => {
                targets.add(example);
                targets.add(caption);
                targets.add(composition);
                targets.add(level1);
                targets.add(level2);
                targets.add(container);
                targets.add(popup);
            });
            observed.forEach(node => {
                if (!targets.has(node)) {
                    resize.unobserve(node);
                    observed.delete(node);
                }
            });
            targets.forEach(node => {
                if (!observed.has(node)) {
                    resize.observe(node);
                    observed.add(node);
                }
            });
        }
        const mutation = new MutationObserver(records => {
            if (records.every(record => record.type === 'attributes' && record.attributeName === 'style' &&
                record.target instanceof HTMLElement &&
                writtenStyles.get(record.target) === record.target.getAttribute('style'))) {
                return;
            }
            observeGeometry();
            schedule();
        });
        mutation.observe(root, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: ['class', 'style', 'id', 'aria-controls', 'aria-expanded'],
        });
        const theme = new MutationObserver(schedule);
        for (let ancestor = root.parentElement; ancestor; ancestor = ancestor.parentElement) {
            theme.observe(ancestor, { attributes: true, attributeFilter: ['class', 'style', 'dir'] });
        }
        theme.observe(doc.head, { subtree: true, childList: true, characterData: true, attributes: true });
        doc.fonts.addEventListener('loading', schedule);
        doc.fonts.addEventListener('loadingdone', schedule);
        doc.fonts.addEventListener('loadingerror', fontError);
        root.addEventListener('scroll', schedule, true);
        doc.addEventListener('load', schedule, true);
        doc.addEventListener('error', stylesheetError, true);
        function fontError() {
            fail(new Error('Menu popup positioning could not load its fonts'));
        }
        function stylesheetError(event: Event) {
            if (event.target instanceof HTMLLinkElement && event.target.relList.contains('stylesheet')) {
                fail(new Error(`Menu popup positioning could not load stylesheet: ${event.target.href}`));
            }
        }
        observeGeometry();
        if (doc.fonts.status === 'loaded') {
            position();
        } else {
            void doc.fonts.ready.then(schedule, fail);
        }

        return () => {
            disposed = true;
            if (frame !== undefined) {
                view.cancelAnimationFrame(frame);
            }
            resize.disconnect();
            mutation.disconnect();
            theme.disconnect();
            doc.fonts.removeEventListener('loading', schedule);
            doc.fonts.removeEventListener('loadingdone', schedule);
            doc.fonts.removeEventListener('loadingerror', fontError);
            root.removeEventListener('scroll', schedule, true);
            doc.removeEventListener('load', schedule, true);
            doc.removeEventListener('error', stylesheetError, true);
            originals.forEach((properties, node) => properties.forEach(({ value, priority }, property) => {
                if (value) {
                    node.style.setProperty(property, value, priority);
                } else {
                    node.style.removeProperty(property);
                }
            }));
            root.dataset.figmaReady = 'false';
        };
    }, []);

    if (positioningError) {
        throw positioningError;
    }

    return (
        <Page ref={pageRef} data-figma-ready="pending">
            <PageHeader>
                <h1 data-figma-name="Title">Menu</h1>
                <div data-figma-name="Link" data-figma-hidden="" aria-hidden="true">
                    <svg data-figma-name="Icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                    </svg>
                    <span data-figma-name="Label">Documentation</span>
                </div>
                <p data-figma-name="Description" data-figma-hidden="" aria-hidden="true">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.
                </p>
            </PageHeader>
            <Column gap={48}>
                <ComponentSet name="Menu Link" gap={24}>
                    {(['horizontal', 'vertical'] as const).map(orientation => {
                        const orientationLabel = orientation === 'horizontal' ? 'Horizontal' : 'Vertical';
                        return (
                            <Row key={orientation} name={`${orientationLabel} Menu Link states`} gap={16}>
                                {linkStates.map(state => menuLinkVariant(orientation, state))}
                            </Row>
                        );
                    })}
                </ComponentSet>
                <ComponentSet name="Menu Item" layout="grid" columns={itemStates.length} gap={24}>
                    {sizes.map(([size, sizeLabel]) => (
                        <Frame
                            key={size}
                            name={`${sizeLabel} Menu Item states`}
                            layout="grid"
                            columns="subgrid"
                            gap={16}
                            style={{ columnGap: 16 }}
                        >
                            {itemStates.map(state => menuItemVariant(size, sizeLabel, state))}
                        </Frame>
                    ))}
                </ComponentSet>
                <ComponentSet name="Menu" gap={24}>
                    {(['horizontal', 'vertical'] as const).map(orientation => (
                        <Row
                            key={orientation}
                            name={`${orientation} Menu states`}
                            gap={32}
                            align="start"
                        >
                            {menuExample(orientation, false, orientation === 'horizontal' ? 272 : 142, orientation === 'horizontal' ? 40 : 80)}
                            {menuExample(orientation, true, orientation === 'horizontal' ? 288 : 139, orientation === 'horizontal' ? 40 : 80)}
                        </Row>
                    ))}
                </ComponentSet>
                <ComponentSet name="Menu Popup" layout="row" gap={24}>
                    {sizes.map(([size, sizeLabel]) => menuPopupVariant(size, sizeLabel))}
                </ComponentSet>
                <Row name="Menu base examples" gap={48} align="start">
                    {baseMenuLink()}
                    <ComponentSet name="_Base Menu Item" layout="row" gap={16}>
                        {sizes.map(([size, sizeLabel]) => baseMenuItem(size, sizeLabel))}
                    </ComponentSet>
                </Row>
            </Column>
        </Page>
    );
}
