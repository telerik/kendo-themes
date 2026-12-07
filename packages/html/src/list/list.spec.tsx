import React from 'react';
import { classNames, optionClassNames, Size } from '../misc';
import { figmaOptionLabel } from '../misc/figma';
import { ListHeader } from './list-header';
import { NoData } from '../nodata';

import { KendoComponent } from '../_types/component';
import { LIST_FOLDER_NAME, LIST_MODULE_NAME } from './constants';
export const LIST_CLASSNAME = `k-list`;

const states = [];

const options = {
    size: [ Size.undefined, Size.small, Size.medium, Size.large ]
};

export type KendoListOptions = {
  size?: (typeof options.size)[number] | null;
};

export type KendoListProps = KendoListOptions & {
    virtualization?: boolean;
    children?: React.ReactNode;
    header?: React.ReactNode;
    selectAll?: React.ReactNode;
    optionLabel?: React.ReactNode;
    customValue?: React.ReactNode;
    noData?: React.ReactNode;
    screenReaders?: boolean;
};

export type KendoListState = { [K in (typeof states)[number]]?: boolean };

const defaultOptions = {
};

/**
 * @aria {role="presentation"} Group headers are presentational, not selectable options.
 */
export const List: KendoComponent<KendoListProps & KendoListState & React.HTMLAttributes<HTMLDivElement>> = (
    props: KendoListProps &
        KendoListState &
        React.HTMLAttributes<HTMLDivElement>
) => {
    const {
        size,
        virtualization,
        children,
        header,
        selectAll,
        optionLabel,
        customValue,
        noData,
        screenReaders,
        ...other
    } = props;

    const childArray = React.Children.toArray(children);
    const firstChild = childArray[0] as React.ReactElement<{ children?: React.ReactNode }>;
    const itemCount = firstChild?.props?.children
        ? React.Children.count(firstChild.props.children)
        : React.Children.count(children);

    return (
        <div
            data-figma-spec="List"
            data-figma-spec-variant={`Size=${figmaOptionLabel(size ?? Size.medium)}`}
            {...other}
            className={classNames(
                props.className,
                LIST_CLASSNAME,
                optionClassNames(LIST_CLASSNAME, {
                    size,
                }),
                {
                    ['k-virtual-list']: virtualization,
                }
            )}>
            {optionLabel}
            {selectAll}
            {customValue}
            {header && <ListHeader>{header}</ListHeader>}
            {children ? children : (noData !== undefined ? noData : <NoData live>No data found.</NoData>)}
            {screenReaders && children && <NoData className="k-sr-only" live>{itemCount} items found.</NoData>}
        </div>
    );
};

List.states = states;
List.options = options;
List.className = LIST_CLASSNAME;
List.defaultOptions = defaultOptions;
List.moduleName = LIST_MODULE_NAME;
List.folderName = LIST_FOLDER_NAME;

export default List;
