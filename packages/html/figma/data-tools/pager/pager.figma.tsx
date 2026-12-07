import './pager.css';
import { Icon } from '../../../src/icon';
import { PagerNormal } from '../../../src/pager';
import {
    FullPager,
    navPositions,
    navStates,
    PageButton,
    pageSizeStates,
    PageSizeControl,
    pageStates,
    PagerNavigationButton,
    sizes,
} from './pager-examples';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

export default function PagerFigmaPage() {
    return (
        <Page name="Pager page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    data-figma-instance="Figma Header"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Frame
                        name="Pager schematic frame"
                        align="center"
                        style={{
                            width: 497,
                            height: 266,
                            boxSizing: 'border-box',
                            borderRadius: 24,
                            background: 'var(--kendo-color-surface)',
                            justifyContent: 'center',
                        }}
                    >
                        <Frame
                            name="Schematic Pager"
                            data-figma-name="Schematic Pager"
                            layout="row"
                            gap={0}
                            align="center"
                            style={{
                                display: 'inline-flex',
                                width: 280.615,
                                height: 52.615,
                                justifyContent: 'center',
                            }}
                        >
                            <PagerNormal
                                size="small"
                                currentPage={1}
                                maxPages={3}
                                pageSizes={false}
                                pagerSizeInfo={false}
                                refresh={false}
                                info={false}
                            />
                        </Frame>
                    </Frame>
                    <Column
                        name="_Base Figma Header"
                        data-figma-instance="_Base Figma Header"
                        gap={24}
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">Pager</h1>
                        <a
                            data-figma-name="Link"
                            data-figma-instance="Link"
                            href="https://www.telerik.com/kendo-react-ui/components/pager/"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                width: 'fit-content',
                                textDecoration: 'underline',
                            }}
                        >
                            <Icon
                                icon="hyperlink-open"
                                size="small"
                                data-figma-name="hyperlink-open"
                                data-figma-instance="hyperlink-open"
                                data-figma-instance-variant="Style=Outline"
                                data-figma-swap="Instance"
                            />
                            <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                                DOCUMENTATION
                            </span>
                        </a>
                        <p data-figma-name="Description">
                            Pagers are UI elements that divide a large amount of data into multiple pages and navigate the users through them.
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

            <Row name="Pager component sets" gap={64} align="start">
                <Column name="Navigation and page sets" gap={64}>
                    <ComponentSet name="Pager Nav Button" layout="column" gap={32} padding={24}>
                        <LayoutGrid name="Navigation button sizes" columns={3} gap={32} align="start">
                            {sizes.map((size) => (
                                <Example key={size.axis} label={size.axis}>
                                    <Column gap={16}>
                                        {navStates.map((state) => (
                                            <Example key={state} label={state} gap={8}>
                                                <Row name={`${size.axis} ${state} navigation buttons`} gap={12} align="center">
                                                    {navPositions.map((position) => (
                                                        <PagerNavigationButton
                                                            key={`${position.axis}-${state}`}
                                                            size={size}
                                                            position={position}
                                                            state={state}
                                                        />
                                                    ))}
                                                </Row>
                                            </Example>
                                        ))}
                                    </Column>
                                </Example>
                            ))}
                        </LayoutGrid>
                    </ComponentSet>

                    <ComponentSet name="Pages" layout="column" gap={32} padding={24}>
                        <LayoutGrid name="Page button sizes" columns={3} gap={32} align="start">
                            {sizes.map((size) => (
                                <Example key={size.axis} label={size.axis}>
                                    <Column gap={16}>
                                        {pageStates.map((state) => (
                                            <Example key={state} label={state}>
                                                <PageButton size={size} state={state} />
                                            </Example>
                                        ))}
                                    </Column>
                                </Example>
                            ))}
                        </LayoutGrid>
                    </ComponentSet>
                </Column>

                <Column name="Page size and complete Pager sets" gap={64}>
                    <ComponentSet name="Page Size" layout="column" gap={32} padding={24}>
                        <LayoutGrid name="Page size control sizes" columns={3} gap={32} align="start">
                            {sizes.map((size) => (
                                <Example key={size.axis} label={size.axis}>
                                    <Column gap={16}>
                                        {pageSizeStates.map((state) => (
                                            <Example key={state} label={state}>
                                                <PageSizeControl size={size} state={state} />
                                            </Example>
                                        ))}
                                    </Column>
                                </Example>
                            ))}
                        </LayoutGrid>
                    </ComponentSet>

                    <ComponentSet name="Pager" layout="column" gap={24} padding={24}>
                        {sizes.map((size) => (
                            <Example key={size.axis} label={size.axis}>
                                <FullPager size={size} />
                            </Example>
                        ))}
                    </ComponentSet>
                </Column>
            </Row>
        </Page>
    );
}
