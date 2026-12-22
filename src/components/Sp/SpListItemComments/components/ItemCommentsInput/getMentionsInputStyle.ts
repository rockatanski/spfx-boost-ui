import { tokens } from "@fluentui/react-components"
import { MentionsInputProps } from "react-mentions"

export const getMentionsInputStyle = ({disabled}): MentionsInputProps['style'] => ({
    control: {
        fontSize: '14px',
        overflow: 'hidden',
        height: 70,
        display: 'grid',
        paddingBottom: '24px',
        backgroundColor: disabled ? 'transparent' : tokens.colorNeutralBackground1,
        border: 'none',
        cursor: disabled ? 'not-allowed' : 'default'
    },
    input: {
        overflow: 'auto',
        height: 70,
        outline: 'none',
        border: 'none',
        color: disabled ? tokens.colorNeutralForegroundDisabled : tokens.colorNeutralForeground1,
        padding: `${tokens.spacingVerticalSNudge} calc(${tokens.spacingHorizontalMNudge} + ${tokens.spacingHorizontalXXS})`,
        lineHeight: 'normal',
        cursor: disabled ? 'not-allowed' : 'text'
    },
    highlighter: {
        height: 70,
        boxSizing: 'border-box',
        padding: `${tokens.spacingVerticalSNudge} calc(${tokens.spacingHorizontalMNudge} + ${tokens.spacingHorizontalXXS})`,
        lineHeight: 'normal',
        border: 'none'
    },
    suggestions: {
        list: {
            padding: 4,
            borderRadius: tokens.borderRadiusMedium,
            boxShadow: tokens.shadow16
        }
    }
})
