import React from 'react';

import { Popover, PopoverTrigger, Button, PopoverSurface, tokens, makeStyles, mergeClasses, useArrowNavigationGroup, Tooltip } from '@fluentui/react-components';
import { TableRegular } from '@fluentui/react-icons';

import { useIconStyles } from './useIconStyles';

import { insertTable } from 'roosterjs-content-model-api';
import { IconButtonProps } from './IconButtons.types';
import boostUiStrings from 'BoostUiStrings'

export type InsertTableButtonProps = IconButtonProps;

const gridItems = Array.from({ length: 10 }, (_, i) => i + 1);

const useStyles = makeStyles({
    rowContainer: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalXS
    },
    colContainer: {
        display: "flex",
        flexDirection: "row",
        gap: tokens.spacingHorizontalXS
    },
    sizeHandleButton: {
        width: "15px",
        height: "15px",
        minWidth: "15px",
        padding: "0px",
        cursor: "pointer",
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke1}`,
        borderRadius: tokens.borderRadiusNone,
        "&:hover": {
            border: `${tokens.strokeWidthThin} solid ${tokens.colorBrandBackground2Hover}`,
            borderRadius: tokens.borderRadiusNone,
        }
    },

    sizeHandleButtonActive: {
        border: `${tokens.strokeWidthThin} solid ${tokens.colorBrandBackground2Pressed}`
    }
})

export const InsertTableButton: React.FC<InsertTableButtonProps> = ({ editor, handleChange, size, tooltipShowDelay }) => {

    const [rows, setRows] = React.useState(0);
    const [cols, setCols] = React.useState(0);

    const handleCreateTable = (numberOfRows: number, numberOfCols: number) => {
        insertTable(editor, numberOfCols, numberOfRows);
        handleChange?.();
    };

    const focusAttributes = useArrowNavigationGroup({ axis: "grid", circular: true });
    const styles = useIconStyles();
    const tableStyles = useStyles();
    return (
        <Popover trapFocus>
            <PopoverTrigger disableButtonEnhancement>
                <Tooltip content={boostUiStrings.FluentEditor.insertTable} relationship='label' showDelay={tooltipShowDelay}>
                    <Button
                        appearance="subtle"
                        aria-label={boostUiStrings.FluentEditor.insertTable}
                        icon={<TableRegular className={styles.icon} />}
                        name="additionalFormat"
                        value={"code"}

                        size={size}
                    />
                </Tooltip>
            </PopoverTrigger>

            <PopoverSurface>
                <div>{rows} x {cols} Table</div>
                <div className={tableStyles.rowContainer} {...focusAttributes}>
                    {/* create 10 by 10 grid using div */}
                    {/* <For each={gridItems}> */}
                    {gridItems.map((rowsNum) => (
                                <div key={`rows_${rowsNum}`} className={tableStyles.colContainer}>
                                    {/* <For each={gridItems}> */}

                                    {gridItems.map((colsNum) => (
                                                <Button
                                                    key={`cols_${colsNum}`}
                                                    onClick={() => {
                                                        handleCreateTable(rows, cols);
                                                    }}
                                                    onMouseOver={() => {
                                                        setRows(rowsNum);
                                                        setCols(colsNum);
                                                    }}
                                                    onFocus={() => {
                                                        setRows(rowsNum);
                                                        setCols(colsNum);
                                                    }
                                                    }
                                                    size={size}
                                                    appearance='transparent'
                                                    className={mergeClasses(
                                                        tableStyles.sizeHandleButton, 
                                                        rowsNum <= rows && colsNum <= cols && tableStyles.sizeHandleButtonActive
                                                    )}
                                                />
                                            ))
                                        }
                                    {/* </For> */}
                                </div>
                            ))}
                    {/* </For> */}
                </div>
            </PopoverSurface>
        </Popover>

    );
};