import { Fragment, type ReactNode } from 'react';
import { BottomNavItem } from '../../bottom-nav';
import { BubbleNormal } from '../../bubble';
import { BreadcrumbLink } from '../../breadcrumb';
import { IconButton, TextButton } from '../../button';
import { ChipNormal } from '../../chip';
import { CheckboxNormal } from '../../checkbox';
import { ColorPaletteTile } from '../../colorpalette';
import { ComboboxNormal } from '../../combobox';
import { DatePickerNormal } from '../../datepicker';
import { DrawerItem } from '../../drawer';
import { DropdownListNormal } from '../../dropdownlist';
import { ExpansionPanelNormal } from '../../expansion-panel';
import { FloatingActionButton } from '../../fab';
import { ListItem } from '../../list';
import { ListView, ListViewItem } from '../../listview';
import { MaskedTextboxNormal } from '../../maskedtextbox';
import { NumericTextboxNormal } from '../../numerictextbox';
import { PanelBar, PanelBarItem } from '../../panelbar';
import { RadioButtonInsideLabel } from '../../radio';
import { SearchboxNormal } from '../../searchbox';
import { Step, StepList, Stepper } from '../../stepper';
import { SwitchNormal } from '../../switch';
import { TabStrip, TabStripItem } from '../../tabstrip';
import { TextareaNormal } from '../../textarea';
import { TextboxNormal } from '../../textbox';
import { TreeviewItem } from '../../treeview';

const styles = `
    #test-area {
        grid-template-columns: 200px repeat(2, 320px);
        gap: 12px 24px;
        align-items: center;
        max-width: 900px;
    }
    #test-area > .row-label {
        font-weight: 600;
    }
`;

type Row = {
    name: string;
    render: (focus: boolean) => ReactNode;
};

const rows: Row[] = [
    // Buttons
    { name: 'Button solid', render: (focus) => <TextButton fillMode="solid" themeColor="primary" focus={focus}>Button</TextButton> },
    { name: 'Button outline', render: (focus) => <TextButton fillMode="outline" focus={focus}>Button</TextButton> },
    { name: 'Button flat', render: (focus) => <TextButton fillMode="flat" focus={focus}>Button</TextButton> },
    { name: 'Button link', render: (focus) => <TextButton fillMode="link" focus={focus}>Button</TextButton> },
    { name: 'Icon button', render: (focus) => <IconButton icon="folder" focus={focus} /> },
    { name: 'FAB', render: (focus) => <FloatingActionButton icon="plus" focus={focus} style={{ position: 'static' }} /> },

    // Selection controls
    { name: 'Checkbox', render: (focus) => <CheckboxNormal focus={focus} /> },
    { name: 'Radio', render: (focus) => <RadioButtonInsideLabel focus={focus}>Label</RadioButtonInsideLabel> },
    { name: 'Switch', render: (focus) => <SwitchNormal focus={focus} /> },
    { name: 'Chip', render: (focus) => <ChipNormal focus={focus} text="Chip" /> },

    // Inputs
    { name: 'Textbox', render: (focus) => <TextboxNormal value="Value" focus={focus} /> },
    { name: 'Textarea', render: (focus) => <TextareaNormal value="Value" focus={focus} /> },
    { name: 'NumericTextBox', render: (focus) => <NumericTextboxNormal value="123" focus={focus} /> },
    { name: 'MaskedTextBox', render: (focus) => <MaskedTextboxNormal value="555-1234" focus={focus} /> },
    { name: 'SearchBox', render: (focus) => <SearchboxNormal value="Search" focus={focus} /> },
    { name: 'DropDownList', render: (focus) => <DropdownListNormal value="Value" focus={focus} /> },
    { name: 'ComboBox', render: (focus) => <ComboboxNormal value="Value" focus={focus} /> },
    { name: 'DatePicker', render: (focus) => <DatePickerNormal value="12/12/2026" focus={focus} /> },

    // Navigation
    { name: 'TabStrip item', render: (focus) => <TabStrip tabStripItems={<TabStripItem first last value="Tab" focus={focus} />} /> },
    { name: 'Breadcrumb link', render: (focus) => <BreadcrumbLink focus={focus}>Link</BreadcrumbLink> },
    { name: 'BottomNavigation item', render: (focus) => <BottomNavItem icon="envelope" text="Item" focus={focus} /> },
    { name: 'Drawer item', render: (focus) => <DrawerItem icon="star" text="Item" focus={focus} /> },
    { name: 'PanelBar item', render: (focus) => <PanelBar children={<PanelBarItem header text="Item" focus={focus} />} /> },
    { name: 'TreeView item', render: (focus) => <TreeviewItem text="Item" focus={focus} /> },
    { name: 'Stepper step', render: (focus) => <Stepper children={<StepList><Step current icon="user" label="Step" focus={focus} /></StepList>} /> },

    // Lists and misc
    { name: 'List item', render: (focus) => <ListItem focus={focus}>Item</ListItem> },
    { name: 'ListView item', render: (focus) => <ListView children={<ListViewItem focus={focus}><div>Item</div></ListViewItem>} /> },
    { name: 'ExpansionPanel', render: (focus) => <ExpansionPanelNormal title="Panel" subtitle="Subtitle" focus={focus} /> },
    { name: 'ColorPalette tile', render: (focus) => <ColorPaletteTile color="#ff6358" focus={focus} /> },
    { name: 'Bubble', render: (focus) => <BubbleNormal focus={focus} /> },
];

export default () => (
    <>
        <style>{styles}</style>
        <div id="test-area" className="k-d-grid">
            <span></span>
            <span className="row-label">Normal</span>
            <span className="row-label">Focus</span>

            {rows.map(({ name, render }) => (
                <Fragment key={name}>
                    <span className="row-label">{name}</span>
                    <span>{render(false)}</span>
                    <span>{render(true)}</span>
                </Fragment>
            ))}
        </div>
    </>
);
