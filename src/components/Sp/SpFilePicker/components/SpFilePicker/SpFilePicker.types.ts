import { SpComponentContextProps } from '@/services'
import type * as React from 'react'
import type { ComponentProps, ComponentState, Slot } from '@fluentui/react-components'
import { OpenChangeHandler } from '@/utilities'

import { SpFilePickerFileType } from '../../utils/spFilePickerFileTypes'

export type SpFilePickerSite = {
    title: string;
    /** absolute url of the web */
    url: string;
    description?: string;
    logo?: string;
}

export type SpFilePickerLibrary = {
    id: string;
    title: string;
    description?: string;
    itemCount?: number;
    /** server relative url of the library root folder */
    serverRelativeUrl: string;
}

export type SpFilePickerFolder = {
    name: string;
    serverRelativeUrl: string;
    itemCount?: number;
    modified?: string;
}

/**
 * Selected file
 */
export type SpFilePickerValue = {
    name: string;
    /** absolute url of the file */
    url: string;
    serverRelativeUrl: string;
    uniqueId?: string;
    size?: number;
    modified?: string;
    /** absolute url of the web of the file */
    webUrl: string;
    /** title of the web of the file */
    webTitle?: string;
    libraryId?: string;
    libraryTitle?: string;
    /** absolute url of the library root folder */
    libraryUrl?: string;
    /** folder names between the library and the file */
    folderPath?: string[];
}

/**
 * Allowed files: extensions ('jpeg', '.png') or groups ('image', 'pdf', 'office', ...)
 */
export type SpFilePickerAccept = (SpFilePickerFileType | string)[]

export type SpFilePickerDialogProps = SpComponentContextProps & {
    /** Dialog open state */
    open: boolean;
    onOpenChange?: OpenChangeHandler;
    /**
     * Allowed files, e.g. ['jpeg', 'jpg'] or ['image']; all files if empty
     */
    accept?: SpFilePickerAccept;
    /**
     * Files that are not allowed are shown disabled instead of hidden
     * @default false
     */
    showNotAccepted?: boolean;
    /**
     * Preselected file: the dialog opens in its folder and selects it
     * (folder deleted -> library, library deleted -> site, otherwise the start web)
     */
    defaultValue?: SpFilePickerValue;
    /** dialog title */
    title?: string;
    /** Called when a file is confirmed (Select button or double click) */
    onChange?: (ev: React.SyntheticEvent, data: { value: SpFilePickerValue }) => void;
}

export type SpFilePickerSlots = {
    root: NonNullable<Slot<'div'>>;
}

export type SpFilePickerOnChangeData = {
    /** Absolute url of the selected file, undefined when removed */
    value: string | undefined;
    /** File info (name, web, library, folders), undefined when removed */
    file?: SpFilePickerValue;
}

export type SpFilePickerProps = Omit<ComponentProps<SpFilePickerSlots>, 'onChange' | 'defaultValue'> &
    Pick<SpFilePickerDialogProps, 'context' | 'web' | 'accept' | 'showNotAccepted'> & {
    /** Absolute url of the selected file, controlled */
    value?: string;
    /** Absolute url of the selected file, uncontrolled */
    defaultValue?: string;
    /** Called when a file is selected or removed */
    onChange?: (ev: React.SyntheticEvent | null, data: SpFilePickerOnChangeData) => void;
    /** Dialog open state, controlled */
    open?: boolean;
    /** Dialog open state, uncontrolled */
    defaultOpen?: boolean;
    onOpenChange?: OpenChangeHandler;
    /** dialog title */
    dialogTitle?: string;
    /** text of the button when no file is selected */
    placeholder?: string;
    disabled?: boolean;
    readOnly?: boolean;
}

export type SpFilePickerState = ComponentState<SpFilePickerSlots> &
    Pick<SpFilePickerProps, 'context' | 'web' | 'accept' | 'showNotAccepted' | 'dialogTitle' | 'placeholder' | 'disabled'> & {
    value: string | undefined;
    /** Resolved file info of the value */
    file: SpFilePickerValue | undefined;
    resolving: boolean;
    /** Not disabled and not read-only */
    canChange: boolean;
    open: boolean;
    setOpen: (ev: React.SyntheticEvent | Event | null, open: boolean) => void;
    setValue: (ev: React.SyntheticEvent | null, url: string | undefined, file?: SpFilePickerValue) => void;
}
