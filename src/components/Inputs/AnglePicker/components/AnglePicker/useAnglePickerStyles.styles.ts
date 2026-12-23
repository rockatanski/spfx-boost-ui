import { makeStyles, mergeClasses, SlotClassNames, tokens } from "@fluentui/react-components";

import { AnglePickerSlots, AnglePickerState } from "./AnglePicker.types";

export const anglePickerClassNames: SlotClassNames<AnglePickerSlots> = {
    root: "fui-AnglePicker",
    dial: "fui-AnglePicker__dial",
    input: "fui-AnglePicker__input",
};

const useStyles = makeStyles({
    root: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: tokens.spacingVerticalS,
        color: tokens.colorNeutralForeground1,
    },
    dial: {
        position: "relative",
        cursor: "pointer",
        userSelect: "none",
        outline: "none",
        // touch: dragging turns the thumb instead of scrolling the page
        touchAction: "none",
        WebkitTapHighlightColor: "transparent",
    },
    tick: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        width: "100%",
        height: "100%",
        transformOrigin: "50% 50%",
        transform: "rotate(var(--angle))",
        justifyItems: "center",
        "::after": {
            content: '""',
            display: "block",
            width: "1px",
            height: '4%',
            minHeight: '4px',
            background: "gray",
            borderRadius: tokens.borderRadiusCircular
        }
    },
    tickMajor: {
        "::after": {
            content: '""',
            display: "block",
            width: "2px",
            height: '8%',
            minHeight: '8px',
            background: "gray",
            borderRadius: tokens.borderRadiusCircular
        }
    },
    thumbContainer: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        transformOrigin: "50% 50%",
        transform: "rotate(var(--fui-AnglePicker__thumb--angle))",
        justifyItems: "center",
    },
    thumb: {
        display: "grid",
        placeItems: "center",
        height: "var(--fui-AnglePicker__thumb--size)",
        width: "var(--fui-AnglePicker__thumb--size)",
        zIndex: 1,
        cursor: "pointer",
        pointerEvents: "none",
        backgroundColor: tokens.colorCompoundBrandBackground,
        boxShadow: `0 0 0 calc(var(--fui-AnglePicker__thumb--size) * .2) var(--colorNeutralBackground1) inset`,
        borderRadius: tokens.borderRadiusCircular,
        '::after': {
            content: '""',
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            border: `calc(var(--fui-AnglePicker__thumb--size) * .05) solid ${tokens.colorNeutralStroke1}`,
            borderRadius: tokens.borderRadiusCircular
        }
    },
    thumbLine: {
        width: "2px",
        height: "calc(50% - var(--fui-AnglePicker__thumb--size))",
        backgroundColor: tokens.colorCompoundBrandBackground,
    },
    disabled: {
        opacity: 0.6,
    },
    dialDisabled: {
        cursor: "default",
        touchAction: "auto",
    },
    input: {
        maxWidth: "56px",
        zIndex: 8,
        "& input": { padding: 0, textAlign: "end" },
    },
    angleLabel: {
        color: tokens.colorNeutralForeground3,
        fontSize: tokens.fontSizeBase200,
        display: "grid",
        placeItems: "center",
        // the container is already rotated to the mark, only move the label inwards
        paddingTop: "2px",
        zIndex: 1,
        cursor: "pointer",
        pointerEvents: "none",
    },
    /** labels inside the major ticks */
    angleLabelInset: {
        paddingTop: "calc(8% + 6px)",
    },
    angleLabelText: {
        transform: "rotate(calc(-1 * var(--fui-AnglePicker__label--angle)))",
    },
})

/** Classes of the inner parts (ticks, labels, thumb), used by AnglePicker.tsx */
export const useAnglePickerInnerStyles = useStyles

/** Apply styling to the AnglePicker slots based on the state */
export const useAnglePickerStyles = (state: AnglePickerState): AnglePickerState => {
    const classes = useStyles()
    state.root.className = mergeClasses(anglePickerClassNames.root, classes.root, state.disabled && classes.disabled, state.root.className)
    state.dial.className = mergeClasses(anglePickerClassNames.dial, classes.dial, state.disabled && classes.dialDisabled, state.dial.className)
    if (state.input) state.input.className = mergeClasses(anglePickerClassNames.input, classes.input, state.input.className)
    return state
}
