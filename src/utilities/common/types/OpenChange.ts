/** Data of onOpenChange, like Fluent UI v9 popups */
export type OpenChangeData = { open: boolean }

/**
 * onOpenChange(ev, { open }). ev is null when the popup closes without a user event (e.g. after a selection).
 */
export type OpenChangeHandler = (ev: React.SyntheticEvent | Event | null, data: OpenChangeData) => void
