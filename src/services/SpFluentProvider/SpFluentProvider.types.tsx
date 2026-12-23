import { Theme } from '@fluentui/react-components';
import { OpenLinkFunction } from './openLink';

export type SpFluentProviderProps = React.PropsWithChildren<{}> & {
    /** Prefix for generated ids, e.g. `this.instanceId` */
    id?: string;
    /** `webDarkTheme` instead of `webLightTheme` when no `theme` is given */
    isDarkTheme?: boolean;
    style?: React.CSSProperties;
    className?: string;
    /** Own Fluent v9 theme, e.g. from `sharePointToFluentV9Theme` */
    theme?: Partial<Theme>;
    /**
     * Opens every link inside of the provider, instead of a new browser tab.
     * For hosts that block popups or show the component in an iframe, e.g. Copilot UX components:
     * `openLink={(url) => this.context.copilotBridge.openLinkAsync(url)}`
     */
    openLink?: OpenLinkFunction;
    /**
     * Makes the page higher while a popup is open that would not fit (calendar, suggestions, dialog).
     * For iframes that are as high as their content, e.g. Copilot UX components in inline mode.
     * @default false
     */
    fitPopups?: boolean;
}