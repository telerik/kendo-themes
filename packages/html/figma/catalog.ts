interface FigmaFamily {
    id: string;
    name: string;
    components: readonly (readonly [string, string])[];
}

export const figmaCatalog: readonly FigmaFamily[] = [
    { id: 'buttons', name: 'Buttons', components: [
        [ 'button-group', 'ButtonGroup' ], [ 'segmented-control', 'SegmentedControl' ],
        [ 'smart-paste-button', 'SmartPaste' ], [ 'button', 'Button' ],
        [ 'chip', 'Chip' ], [ 'chip-list', 'ChipList' ],
        [ 'dropdown-button', 'DropDownButton' ], [ 'split-button', 'SplitButton' ],
        [ 'toolbar', 'Toolbar' ], [ 'fab', 'FloatingActionButton' ],
        [ 'speech-to-text-button', 'SpeechToTextButton' ],
    ] },
    { id: 'conversational-ui', name: 'Conversational UI', components: [
        [ 'ai-prompt', 'AIPrompt' ], [ 'chat', 'Chat' ],
        [ 'prompt-box', 'PromptBox' ], [ 'smart-box', 'SmartBox' ],
    ] },
    { id: 'date-inputs', name: 'Date Inputs', components: [
        [ 'time-picker', 'TimePicker' ], [ 'date-input', 'DateInput' ],
        [ 'calendar', 'Calendar' ], [ 'date-picker', 'DatePicker' ],
        [ 'multiview-calendar', 'MultiViewCalendar' ], [ 'date-range-picker', 'DateRangePicker' ],
        [ 'date-time-picker', 'DateTimePicker' ], [ 'time-duration-picker', 'TimeDurationPicker' ],
    ] },
    { id: 'data-management', name: 'Data Management', components: [
        [ 'file-manager', 'FileManager' ], [ 'spreadsheet', 'Spreadsheet' ],
    ] },
    { id: 'data-tools', name: 'Data Tools', components: [ [ 'pager', 'Pager' ], [ 'filter', 'Filter' ] ] },
    { id: 'diagrams', name: 'Diagrams', components: [
        [ 'diagram', 'Diagram' ], [ 'orgchart', 'OrgChart' ], [ 'workflow-diagram', 'Workflow Diagram' ],
    ] },
    { id: 'dropdowns', name: 'Dropdowns', components: [
        [ 'autocomplete', 'AutoComplete' ], [ 'dropdownlist', 'DropDownList' ],
        [ 'combobox', 'ComboBox' ], [ 'multiselect', 'MultiSelect' ],
        [ 'multiselecttree', 'MultiSelectTree' ], [ 'dropdowntree', 'DropDownTree' ],
        [ 'multicolumncombobox', 'MultiColumnComboBox' ], [ 'list', 'List' ],
    ] },
    { id: 'dialogs', name: 'Dialogs', components: [ [ 'window', 'Window' ], [ 'dialog', 'Dialog' ] ] },
    { id: 'editors', name: 'Editors', components: [ [ 'editor', 'Editor' ], [ 'captcha', 'Captcha' ] ] },
    { id: 'gantt', name: 'Gantt', components: [ [ 'gantt', 'Gantt' ] ] },
    { id: 'gauges', name: 'Gauges', components: [
        [ 'arc-gauge', 'Arc Gauge' ], [ 'circular-gauge', 'Circular Gauge' ],
        [ 'linear-gauge', 'Linear Gauge' ], [ 'radial-gauge', 'Radial Gauge' ],
    ] },
    { id: 'form', name: 'Form', components: [ [ 'form', 'Form' ], [ 'message-box', 'MessageBox' ] ] },
    { id: 'grids', name: 'Grids', components: [
        [ 'grid', 'Grid' ], [ 'pivotgrid', 'PivotGrid' ], [ 'propertygrid', 'PropertyGrid' ],
    ] },
    { id: 'imageeditor', name: 'ImageEditor', components: [ [ 'imageeditor', 'ImageEditor' ] ] },
    { id: 'indicators', name: 'Indicators', components: [
        [ 'notification', 'Notification' ], [ 'badge', 'Badge' ],
        [ 'loader', 'Loader' ], [ 'skeleton', 'Skeleton' ],
    ] },
    { id: 'labels', name: 'Labels', components: [
        [ 'label', 'Label' ], [ 'hint', 'Hint' ], [ 'error', 'Error' ], [ 'floating-label', 'Floating Label' ],
    ] },
    { id: 'inputs', name: 'Inputs', components: [
        [ 'input', 'Input (TextBox)' ], [ 'numerictextbox', 'NumericTextBox' ],
        [ 'maskedtextbox', 'MaskedTextBox' ], [ 'otp', 'OTP Input' ],
        [ 'checkbox', 'Checkbox' ], [ 'checkbox-group', 'CheckboxGroup' ],
        [ 'radio-button', 'RadioButton' ], [ 'radio-group', 'RadioGroup' ],
        [ 'switch', 'Switch' ], [ 'rating', 'Rating' ], [ 'slider', 'Slider' ],
        [ 'textarea', 'TextArea' ], [ 'colorpicker', 'ColorPicker' ],
        [ 'flatcolorpicker', 'FlatColorPicker' ], [ 'colorgradient', 'ColorGradient' ],
        [ 'colorpalette', 'ColorPalette' ],
    ] },
    { id: 'layout', name: 'Layout', components: [
        [ 'menu', 'Menu' ], [ 'drawer', 'Drawer' ], [ 'avatar', 'Avatar' ],
        [ 'tabstrip', 'TabStrip' ], [ 'card', 'Card' ], [ 'panelbar', 'PanelBar' ],
        [ 'breadcrumb', 'Breadcrumb' ], [ 'stepper', 'Stepper' ], [ 'splitter', 'Splitter' ],
        [ 'appbar', 'AppBar' ], [ 'bottom-nav', 'BottomNavigation' ], [ 'popover', 'Popover' ],
        [ 'action-sheet', 'ActionSheet' ], [ 'expansion-panel', 'ExpansionPanel' ],
        [ 'tilelayout', 'TileLayout' ], [ 'dock-manager', 'DockManager' ],
    ] },
    { id: 'listbox', name: 'ListBox', components: [ [ 'listbox', 'ListBox' ] ] },
    { id: 'listview', name: 'ListView', components: [ [ 'listview', 'ListView' ] ] },
    { id: 'llm-kit', name: 'LLM Kit', components: [
        [ 'reasoning', 'Reasoning' ], [ 'checkpoint', 'Restore Checkpoint' ],
        [ 'chain-of-thought', 'Chain of Thought' ], [ 'tool-call', 'Tool Call' ],
    ] },
    { id: 'map', name: 'Map', components: [ [ 'map', 'Map' ], [ 'bubble', 'Bubble Layer' ] ] },
    { id: 'media', name: 'Media', components: [ [ 'mediaplayer', 'MediaPlayer' ], [ 'scrollview', 'ScrollView' ] ] },
    { id: 'pdfviewer', name: 'PDFViewer', components: [ [ 'pdf-viewer', 'PDFViewer' ] ] },
    { id: 'popup', name: 'Popup', components: [ [ 'popup', 'Popup' ] ] },
    { id: 'progressbars', name: 'ProgressBars', components: [
        [ 'progressbar', 'ProgressBar' ], [ 'chunk-progressbar', 'ChunkProgressBar' ],
    ] },
    { id: 'scheduler', name: 'Scheduler', components: [ [ 'scheduler', 'Scheduler' ] ] },
    { id: 'signature', name: 'Signature', components: [ [ 'signature', 'Signature' ] ] },
    { id: 'taskboard', name: 'TaskBoard', components: [ [ 'taskboard', 'TaskBoard' ] ] },
    { id: 'timeline', name: 'Timeline', components: [ [ 'timeline', 'Timeline' ] ] },
    { id: 'tooltip', name: 'Tooltip', components: [ [ 'tooltip', 'Tooltip' ] ] },
    { id: 'treelist', name: 'TreeList', components: [ [ 'treelist', 'TreeList' ] ] },
    { id: 'treeview', name: 'TreeView', components: [ [ 'treeview', 'TreeView' ] ] },
    { id: 'upload', name: 'Upload', components: [ [ 'upload', 'Upload' ] ] },
    { id: 'wizard', name: 'Wizard', components: [ [ 'wizard', 'Wizard' ] ] },
    { id: 'charts', name: 'Charts', components: [
        [ 'chart-heatmap', 'Heatmap' ], [ 'chart-bar', 'Bar' ],
        [ 'chart-bullet', 'Bullet' ], [ 'chart-pie', 'Pie' ],
        [ 'chart-donut', 'Donut' ], [ 'chart-bubble', 'Bubble' ],
        [ 'chart-treemap', 'Treemap' ], [ 'chart-funnel', 'Funnel' ],
        [ 'chart-line', 'Line' ], [ 'chart-scatter', 'Scatter' ],
        [ 'chart-area', 'Area' ], [ 'chart-rangearea', 'RangeArea' ],
        [ 'chart-radar', 'Radar' ], [ 'chart-sparkline', 'Sparkline' ],
        [ 'chart-stockchart', 'StockChart' ], [ 'chart-box-plot', 'Box Plot' ],
        [ 'chart-rangebar', 'RangeBar' ], [ 'chart-waterfall', 'Waterfall' ],
        [ 'chart-sankey', 'Sankey' ], [ 'chart-wizard', 'Chart Wizard' ], [ 'chart', 'Chart' ],
    ] },
    { id: 'icons', name: 'Icons', components: [ [ 'icon-library', 'Icon Library' ], [ 'icon', 'Icon' ] ] },
    { id: 'styles', name: 'Styles', components: [ [ 'styles', 'Styles overview' ] ] },
];
