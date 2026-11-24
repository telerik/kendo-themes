import type { CSSProperties } from 'react';
import { Appbar, AppbarSection } from '../../../src/appbar';
import { Avatar } from '../../../src/avatar';
import { Button } from '../../../src/button';
import { Icon } from '../../../src/icon';
import { Input, InputClearValue, InputInnerInput } from '../../../src/input';
import { TEXTBOX_CLASSNAME } from '../../../src/textbox';
import { Column, ComponentSet, Example, Frame, Page, PageHeader } from '../../shared/layout';

const themeColors = [
    { value: 'base', label: 'Base' },
    { value: 'primary', label: 'Primary' },
    { value: 'secondary', label: 'Secondary' },
    { value: 'tertiary', label: 'Tertiary' },
    { value: 'inverse', label: 'Inverse' },
] as const;

const sectionStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
};

const buttonVariant = (content: 'Icon Only' | 'Icon & Text') =>
    `Size=Medium, Fill Mode=Flat, Theme Color=Base, Content=${content}, State=Normal`;

function HeaderSchematic() {
    return (
        <Frame
            name="components-appbar-schematic"
            align="center"
            aria-hidden="true"
            data-figma-fill="--kendo-color-base"
            data-figma-sizing="fixed,fixed"
            style={{
                position: 'relative',
                width: 496.923,
                height: 266,
                borderRadius: 24,
                background: 'var(--kendo-color-base)',
                flex: 'none',
            }}
        />
    );
}

function VisibleIcon({ name }: { name: string }) {
    return (
        <Icon
            icon={name}
            className="k-button-icon"
            data-figma-name="Icon Before"
            data-figma-bool="Show Icon"
            data-figma-sizing="fixed,fixed"
            data-figma-instance={name}
            data-figma-instance-variant="Style=Outline"
            data-figma-swap="Instance"
        />
    );
}

function IconButton({ icon }: { icon: string }) {
    return (
        <Button
            data-figma-name="Button"
            data-figma-instance="Button"
            data-figma-instance-variant={buttonVariant('Icon Only')}
            size="medium"
            fillMode="flat"
            themeColor="base"
            icon={<VisibleIcon name={icon} />}
            aria-label="Folder"
        />
    );
}

function TextButton() {
    return (
        <Button
            data-figma-name="Button"
            data-figma-instance="Button"
            data-figma-instance-variant={buttonVariant('Icon & Text')}
            size="medium"
            fillMode="flat"
            themeColor="base"
            text="Button"
        />
    );
}

function AppBarVariant({
    value,
    label,
}: {
    value: typeof themeColors[number]['value'];
    label: typeof themeColors[number]['label'];
}) {
    return (
        <Appbar
            data-figma-name="AppBar"
            data-figma-component="AppBar"
            data-figma-variant={`Theme Color=${label}`}
            themeColor={value}
            positionMode="sticky"
            position="top"
            style={{ width: 800 }}
        >
            <AppbarSection
                data-figma-name="Heading and Buttons"
                data-figma-slot-inside="AppBar Slot"
                style={{ ...sectionStyle, gap: 0 }}
            >
                <IconButton icon="menu" />
                <span
                    className="k-spacer k-spacer-sized"
                    data-figma-name="Spacer"
                    data-figma-slot-inside="AppBar Slot"
                    style={{ width: 8 }}
                />
                <AppbarSection
                    data-figma-name="Heading + Menu"
                    data-figma-slot-inside="AppBar Slot"
                    style={{ ...sectionStyle, gap: 32 }}
                >
                    <h3
                        data-figma-name="Title"
                        data-figma-text="Title"
                        style={{ margin: 0, font: '500 18px/22px Inter, system-ui, sans-serif' }}
                    >
                        AppBar
                    </h3>
                    <AppbarSection
                        data-figma-name="Menu Items"
                        data-figma-slot-inside="AppBar Slot"
                        style={{ ...sectionStyle, gap: 0 }}
                    >
                        <TextButton />
                        <TextButton />
                        <TextButton />
                    </AppbarSection>
                </AppbarSection>
            </AppbarSection>
            <span className="k-spacer" data-figma-name="Spacer" data-figma-slot-inside="AppBar Slot" />
            <AppbarSection data-figma-name="Input" data-figma-slot-inside="AppBar Slot">
                <Input
                    className={TEXTBOX_CLASSNAME}
                    data-figma-name="Input"
                    data-figma-instance="Input"
                    data-figma-instance-variant="Size=Medium, Fill Mode=Solid, State=Normal"
                    size="medium"
                    fillMode="solid"
                    style={{ width: 220 }}
                >
                    <InputInnerInput
                        value="Input Value"
                        data-figma-name="Placeholder"
                        data-figma-text="Value"
                    />
                    <InputClearValue value="Input Value" />
                </Input>
            </AppbarSection>
            <AppbarSection
                data-figma-name="Icons"
                data-figma-slot-inside="AppBar Slot"
                style={{ ...sectionStyle, gap: 8 }}
            >
                <IconButton icon="bell" />
                <span className="k-appbar-separator" data-figma-name="Separator" />
                <Avatar
                    className="k-mx-sm"
                    data-figma-name="Avatar"
                    data-figma-instance="Avatar"
                    data-figma-instance-variant="Size=Large, Fill Mode=Filled, Shape=Circle, Content=Text"
                    size="large"
                    rounded="full"
                    fillMode="solid"
                    type="text"
                    style={{ width: 30, height: 30, minWidth: 30, flex: '0 0 30px' }}
                >
                    K
                </Avatar>
            </AppbarSection>
        </Appbar>
    );
}

export default function AppBarFigmaPage() {
    return (
        <Page name="AppBar page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    data-figma-sizing="hug,hug"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <HeaderSchematic />
                    <Column
                        name="Header Text"
                        data-figma-color="--kendo-color-on-app-surface"
                        data-figma-sizing="fixed,hug"
                        gap={24}
                        style={{
                            width: 1050,
                            color: 'var(--kendo-color-on-app-surface)',
                            fontFamily: 'Roboto, Inter, sans-serif',
                        }}
                    >
                        <h1 data-figma-name="Title">AppBar</h1>
                        <a
                            data-figma-name="Documentation"
                            data-figma-color="--kendo-color-secondary"
                            href="https://www.telerik.com/kendo-react-ui/components/layout/appbar"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                height: 28,
                                width: 'fit-content',
                                fontSize: 20,
                                lineHeight: 1.42,
                                textDecoration: 'underline',
                                textTransform: 'uppercase',
                            }}
                        >
                            <Icon
                                icon="hyperlink-open"
                                data-figma-name="Icon"
                                style={{ width: 24, height: 24 }}
                            />
                            <span data-figma-name="Label" data-figma-text="Documentation">
                                Documentation
                            </span>
                        </a>
                        <p data-figma-name="Description">
                            AppBars are navigational UI elements providing easy access to various functions, menus, or tools within an application.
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

            <ComponentSet name="AppBar" layout="column" gap={40} padding={24}>
                {themeColors.map(({ value, label }) => (
                    <Example key={value} label={label.toUpperCase()} gap={16}>
                        <AppBarVariant value={value} label={label} />
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
