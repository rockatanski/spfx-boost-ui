import { Theme } from '@fluentui/react-components';

export type SpFluentProviderProps = React.PropsWithChildren<{}> & {
    id?: string;
    isDarkTheme?: boolean;
    style?: React.CSSProperties;
    className?: string;
    theme?: Partial<Theme>;
}