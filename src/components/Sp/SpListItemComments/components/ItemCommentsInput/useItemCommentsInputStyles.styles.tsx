import { makeStyles, tokens } from "@fluentui/react-components"

export const useItemCommentsInputStyles = makeStyles({
    root: {
        position: 'relative',
        marginTop: tokens.spacingVerticalSNudge,
    },
    mentionsInput: {
        borderRadius: tokens.borderRadiusMedium,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke1}`,
        borderBottomColor: tokens.colorNeutralStrokeAccessible,
        overflow: 'hidden',
        ':after': {
            content: "''",
            position: 'absolute',
            width: '100%',
            height: '6px',
            bottom: 0,
            borderRadius: tokens.borderRadiusMedium,
            borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorCompoundBrandStrokePressed}`,	
            transform: 'scaleX(0)',
            transitionProperty: 'transform',
            transitionDuration: tokens.durationFaster,
            transitionDelay: tokens.curveDecelerateMid,
        },
        ':has(textarea:focus)::after': {
            content: "''",
            position: 'absolute',
            width: '100%',
            height: '6px',
            bottom: 0,
            borderRadius: tokens.borderRadiusMedium,
            borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorCompoundBrandStrokePressed}`,	
            transform: 'scaleX(1)',
            transitionProperty: 'transform',
            transitionDuration: tokens.durationNormal,
            transitionDelay: tokens.curveDecelerateMid
        },
    },
    mention: {
        position: 'relative',
        zIndex: 1,
        color: tokens.colorBrandForegroundLink
    },
    suggestion: {
        display: 'flex',
        alignContent: 'center',
        alignItems: 'center',
        padding: tokens.spacingVerticalSNudge,
        backgroundColor: tokens.colorNeutralBackground1,
        borderRadius: tokens.borderRadiusMedium,
        ':hover': {
            backgroundColor: tokens.colorNeutralBackground1Hover
        },
        ':active': {
            backgroundColor: tokens.colorNeutralBackground1Pressed
        }
    },
    inputButtonContainer: {
        display: 'flex',
        position: 'absolute',
        bottom: tokens.spacingVerticalSNudge,
        right: tokens.spacingHorizontalXXS,
        gap: tokens.spacingHorizontalXXS        
    }
})