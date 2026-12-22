import { makeStyles } from '@fluentui/react-components'

export const useSpSiteOptionsStyles = makeStyles({
    pickerOption: {
        display: 'flex',
        justifyContent: 'space-between',
        ':hover .fui-Button': {
            display: 'inline-flex'
        }
    },
    buttonLink: {
        display: 'none'
    }
})