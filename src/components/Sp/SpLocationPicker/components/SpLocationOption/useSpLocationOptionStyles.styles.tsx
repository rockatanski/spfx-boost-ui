import { makeStyles } from '@fluentui/react-components'

export const useSpLocationOptionStyles = makeStyles({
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