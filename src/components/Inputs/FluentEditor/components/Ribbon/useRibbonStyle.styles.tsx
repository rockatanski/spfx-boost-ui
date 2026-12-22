import { makeStyles, tokens } from "@fluentui/react-components";

export const useRibbonStyle = makeStyles({
    toolbar: {
        display: "flex",
        alignContent: "center",
        flexWrap: "wrap",
        gap: `${tokens.spacingVerticalXS} ${tokens.spacingVerticalXS}`
    },
    divider: {
        width: tokens.spacingHorizontalM,
        height: "100%",
    },
    menuPopover: {
        minWidth: tokens.spacingHorizontalM,
    },
    dropdown: {
        minWidth: tokens.spacingHorizontalM,
    }
})