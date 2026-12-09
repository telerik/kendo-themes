import { classNames, stateClassNames, States } from '../misc';
import { KendoComponent } from '../_types/component';
import { TABLE_FOLDER_NAME, TABLE_MODULE_NAME } from './constants';

const className = `k-table-td`;

const states = [
    States.focus,
    States.selected,
    States.highlighted
];

export type KendoTableTdProps = {
    text?: string;
    colspan?: any;
    rowspan?: any;
};

export type KendoTableTdState = { [K in (typeof states)[number]]?: boolean };

export const TableTd: KendoComponent<KendoTableTdProps & KendoTableTdState & React.HTMLAttributes<HTMLTableCellElement>> = (
    props: KendoTableTdProps &
        KendoTableTdState &
        React.HTMLAttributes<HTMLTableCellElement>
) => {
    const {
        focus,
        selected,
        highlighted,
        text,
        colspan,
        rowspan,
        ...other
    } = props;

    const textOrChildren = text
        ? text
        : props.children;

    return (
        <td
            colSpan={colspan}
            rowSpan={rowspan}
            {...other}
            className={classNames(
                props.className,
                className,
                stateClassNames(className, {
                    focus,
                    selected,
                    highlighted,
                })
            )}
        >
            {textOrChildren}
        </td>
    );
};

TableTd.states = states;
TableTd.className = className;
TableTd.moduleName = TABLE_MODULE_NAME;
TableTd.folderName = TABLE_FOLDER_NAME;

export default TableTd;
