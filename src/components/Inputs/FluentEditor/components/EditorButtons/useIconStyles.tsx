import { makeStyles, tokens } from "@fluentui/react-components";

export const useIconStyles = makeStyles({
    icon: {
        // fontSize: tokens.fontSizeBase400
    },
    accentIcon: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        zIndex: 1
    },
    menuPopover: {
        minWidth: tokens.spacingHorizontalM,
    },
    dropdown: {
        minWidth: tokens.spacingHorizontalM,
    },
    buttonContent: {
        display: "flex",
        ":before": {
            content: "''!important", 
        },
    },
});