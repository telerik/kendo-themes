import * as React from 'react';
import { classNames } from '../misc';
import { data, axis } from './data';

export const SPREADSHEETDATA_CLASSNAME = `k-spreadsheet-data`;

const states = [];

const options = {};

export type KendoSpreadsheetDataProps = {
    activeCellIndex?: number;
};

const defaultOptions = {};

export const SpreadsheetData = (
    props: KendoSpreadsheetDataProps & React.HTMLAttributes<HTMLDivElement>
) => {
    const {
        activeCellIndex,
        ...other
    } = props;

    const addActiveCell = (data: Array<React.JSX.Element>, activeCellIndex: number) => data.map((element: React.JSX.Element, index: number) => {
        if (index === activeCellIndex) {
            return (
                <div key={element.key ?? undefined} style={element.props.style}
                    className={classNames(
                        element.props.className,
                        "k-spreadsheet-active-cell"
                    )}>
                    {element.props.children}
                </div>
            );
        }
        return element;
    });

    const spreadsheetData = activeCellIndex ? addActiveCell(data, activeCellIndex) : data;

    // Add keys to avoid React "unique key" warnings
    const keyedItems = [ ...axis, ...spreadsheetData ].map((el, i) =>
        el.key ? el : React.cloneElement(el, { key: i })
    );

    return (
        <div
            {...other}
            className={classNames(
                SPREADSHEETDATA_CLASSNAME,
                props.className
            )}>
            {keyedItems}
        </div>
    );
};

SpreadsheetData.states = states;
SpreadsheetData.options = options;
SpreadsheetData.className = SPREADSHEETDATA_CLASSNAME;
SpreadsheetData.defaultOptions = defaultOptions;

export default SpreadsheetData;
