import { Icon } from '../../../src/icon';
import { MessageBox } from '../../../src/message-box';
import { Column, ComponentSet, Example, Frame, Page, PageHeader } from '../../shared/layout';

const message = 'The Quick Brown Fox Jumps Over The Lazy Dog.';
const description =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.';

const variants = [
    { label: 'Freeform', themeColor: undefined },
    { label: 'Base', themeColor: 'base' },
    { label: 'Primary', themeColor: 'primary' },
    { label: 'Secondary', themeColor: 'secondary' },
    { label: 'Tertiary', themeColor: 'tertiary' },
    { label: 'Info', themeColor: 'info' },
    { label: 'Success', themeColor: 'success' },
    { label: 'Warning', themeColor: 'warning' },
    { label: 'Error', themeColor: 'error' },
    { label: 'Inverse', themeColor: 'inverse' },
] as const;

function MessageBoxSchematic() {
    return (
        <Frame
            name="components-chat-schematic"
            data-figma-hidden=""
            aria-hidden="true"
            hidden
            align="center"
            style={{
                width: 496.923,
                height: 266,
                boxSizing: 'border-box',
                padding: 14.615,
                borderRadius: 24,
                background: 'var(--kendo-color-base)',
                justifyContent: 'center',
            }}
        >
            <Frame
                name="Decorative Illustration Placeholder"
                data-figma-fill="--kendo-color-app-surface"
                data-figma-stroke="--kendo-color-border-alt"
                data-figma-stroke-weight="1.462"
                data-figma-sizing="fixed,fixed"
                style={{
                    boxSizing: 'border-box',
                    width: 93.538,
                    height: 93.538,
                    backgroundColor: 'var(--kendo-color-app-surface)',
                    border: '1.462px solid var(--kendo-color-border-alt)',
                }}
            />
        </Frame>
    );
}

export default function MessageBoxFigmaPage() {
    return (
        <Page name="MessageBox page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    data-figma-instance="Figma Header"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <MessageBoxSchematic />
                    <Column
                        name="_Base Figma Header"
                        data-figma-instance="_Base Figma Header"
                        gap={24}
                        style={{ fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">MessageBox</h1>
                        <div data-figma-name="Link" data-figma-hidden="" aria-hidden="true" hidden>
                            <Icon icon="hyperlink-open" size="small" data-figma-name="Icon" />
                            <span data-figma-name="Label" data-figma-text="DOCUMENTATION">
                                Documentation
                            </span>
                        </div>
                        <p data-figma-name="Description" data-figma-hidden="" aria-hidden="true" hidden>
                            {description}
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

            <ComponentSet name="MessageBox" layout="column" gap={24} padding={24}>
                {variants.map(({ label, themeColor }) => (
                    <Example key={label} label={label} gap={16}>
                        <MessageBox
                            data-figma-component="MessageBox"
                            data-figma-variant={`Theme Color=${label}`}
                            themeColor={themeColor}
                        >
                            <div data-figma-name="Content">{message}</div>
                        </MessageBox>
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
