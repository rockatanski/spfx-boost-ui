import { makeStyles, shorthands, tokens } from '@fluentui/react-components'

export const useSpFilePickerDialogStyles = makeStyles({
    surface: {
        width: '1000px',
        maxWidth: 'calc(100vw - 32px)',
    },
    content: {
        display: 'grid',
        gridTemplateColumns: '280px minmax(0, 1fr)',
        gap: tokens.spacingHorizontalL,
        height: '60vh',
        minHeight: '360px',
        '@media (max-width: 720px)': {
            gridTemplateColumns: 'minmax(0, 1fr)',
            gridTemplateRows: '200px minmax(0, 1fr)',
        },
    },
    nav: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalS,
        minHeight: 0,
        ...shorthands.borderRight(tokens.strokeWidthThin, 'solid', tokens.colorNeutralStroke2),
        paddingRight: tokens.spacingHorizontalM,
        '@media (max-width: 720px)': {
            ...shorthands.borderRight('0'),
            paddingRight: 0,
        },
    },
    navList: {
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
        overflowX: 'hidden',
        minHeight: 0,
        flexGrow: 1,
    },
    sectionTitle: {
        color: tokens.colorNeutralForeground3,
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalS} ${tokens.spacingVerticalXS}`,
    },
    main: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalS,
        minHeight: 0,
        minWidth: 0,
    },
    toolbar: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: tokens.spacingHorizontalM,
        flexWrap: 'wrap',
    },
    breadcrumb: {
        minWidth: 0,
        overflow: 'hidden',
    },
    list: {
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
        overflowX: 'hidden',
        minHeight: 0,
        flexGrow: 1,
    },
    row: {
        display: 'grid',
        gridTemplateColumns: '24px minmax(0, 1fr) 110px 80px',
        alignItems: 'center',
        gap: tokens.spacingHorizontalS,
        width: '100%',
        // header (div) and rows (button) must have the same box model, otherwise the columns are shifted
        boxSizing: 'border-box',
        textAlign: 'left',
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalS}`,
        backgroundColor: 'transparent',
        color: tokens.colorNeutralForeground1,
        fontFamily: tokens.fontFamilyBase,
        fontSize: tokens.fontSizeBase300,
        lineHeight: tokens.lineHeightBase300,
        cursor: 'pointer',
        ...shorthands.border('0'),
        ...shorthands.borderRadius(tokens.borderRadiusMedium),
        ':hover': {
            backgroundColor: tokens.colorSubtleBackgroundHover,
        },
        ':focus-visible': {
            outlineStyle: 'solid',
            outlineWidth: tokens.strokeWidthThick,
            outlineColor: tokens.colorStrokeFocus2,
        },
        '@media (max-width: 720px)': {
            gridTemplateColumns: '24px minmax(0, 1fr)',
        },
    },
    navRow: {
        gridTemplateColumns: '24px minmax(0, 1fr)',
        '@media (max-width: 720px)': {
            gridTemplateColumns: '24px minmax(0, 1fr)',
        },
    },
    headerRow: {
        cursor: 'default',
        color: tokens.colorNeutralForeground3,
        fontSize: tokens.fontSizeBase200,
        ...shorthands.borderBottom(tokens.strokeWidthThin, 'solid', tokens.colorNeutralStroke2),
        ...shorthands.borderRadius('0'),
        ':hover': {
            backgroundColor: 'transparent',
        },
    },
    rowActive: {
        backgroundColor: tokens.colorSubtleBackgroundSelected,
        fontWeight: tokens.fontWeightSemibold,
        ':hover': {
            backgroundColor: tokens.colorSubtleBackgroundSelected,
        },
    },
    rowSelected: {
        backgroundColor: tokens.colorBrandBackground2,
        ':hover': {
            backgroundColor: tokens.colorBrandBackground2Hover,
        },
    },
    rowDisabled: {
        cursor: 'not-allowed',
        color: tokens.colorNeutralForegroundDisabled,
        ':hover': {
            backgroundColor: 'transparent',
        },
    },
    name: {
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
    },
    meta: {
        color: tokens.colorNeutralForeground3,
        fontSize: tokens.fontSizeBase200,
        whiteSpace: 'nowrap',
        '@media (max-width: 720px)': {
            display: 'none',
        },
    },
    icon: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: tokens.colorBrandForeground1,
        fontSize: '20px',
    },
    fileIcon: {
        paddingRight: '0 !important',
    },
    message: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: tokens.spacingVerticalXXL,
        color: tokens.colorNeutralForeground3,
        textAlign: 'center',
    },
    selection: {
        flexGrow: 1,
        minWidth: 0,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        color: tokens.colorNeutralForeground3,
        alignSelf: 'center',
    },
})
