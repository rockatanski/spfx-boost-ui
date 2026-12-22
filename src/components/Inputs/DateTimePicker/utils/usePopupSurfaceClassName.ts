import { makeResetStyles, tokens, typographyStyles } from '@fluentui/react-components'

export const usePopupSurfaceClassName = makeResetStyles({
    backgroundColor: tokens.colorNeutralBackground1,
    boxShadow: tokens.shadow16,
    borderRadius: tokens.borderRadiusMedium,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: tokens.colorTransparentStroke,
    display: 'flex',
    flexDirection: 'column',
    color: tokens.colorNeutralForeground1,
    ...typographyStyles.body1,
})