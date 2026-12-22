import React from 'react'

import {
    Avatar,
    Breadcrumb,
    BreadcrumbButton,
    BreadcrumbDivider,
    BreadcrumbItem,
    Button,
    Caption1Strong,
    Dialog,
    DialogActions,
    DialogBody,
    DialogContent,
    DialogSurface,
    DialogTitle,
    mergeClasses,
    SearchBox,
    Spinner,
} from '@fluentui/react-components'
import {
    DismissRegular,
    FolderRegular,
    GlobeRegular,
    LibraryRegular
} from '@fluentui/react-icons'

import { FileIcon } from '../../../../Display/FileIcon'

import { SpFilePickerDialogProps, SpFilePickerSite, SpFilePickerValue } from '../SpFilePicker/SpFilePicker.types'
import { useSpFilePickerBrowser } from '../../hooks/useSpFilePickerBrowser'
import { useSpFilePickerDialogStyles } from './useSpFilePickerDialogStyles.styles'

import boostUiStrings from 'BoostUiStrings'

const formatDate = (value?: string) => value ? new Date(value).toLocaleDateString() : ''

const formatSize = (bytes?: number) => {
    if (bytes === undefined || isNaN(bytes)) return ''
    if (bytes < 1024) return `${bytes} B`

    const units = ['KB', 'MB', 'GB']
    let size = bytes / 1024
    let unit = 0

    while (size >= 1024 && unit < units.length - 1) {
        size /= 1024
        unit++
    }

    return `${size.toLocaleString(undefined, { maximumFractionDigits: 1 })} ${units[unit]}`
}

const isSameSite = (a?: SpFilePickerSite, b?: SpFilePickerSite) => !!a && !!b && a.url.toLowerCase() === b.url.toLowerCase()

/**
 * Dialog to browse all sites, their document libraries and folders and to select a file
 */
export const SpFilePickerDialog: React.FC<SpFilePickerDialogProps> = (props) => {
    const classes = useSpFilePickerDialogStyles()
    const strings = boostUiStrings.Common.filePicker

    const browser = useSpFilePickerBrowser(props)
    const { location, selected } = browser

    const confirm = (ev: React.SyntheticEvent, file: SpFilePickerValue | undefined = selected) => {
        if (!file) return

        props.onChange?.(ev, { value: file })
        props.onOpenChange?.(ev, { open: false })
    }

    const renderSite = (site: SpFilePickerSite) => (
        <button
            key={site.url}
            type='button'
            title={site.url}
            className={mergeClasses(classes.row, classes.navRow, isSameSite(location?.site, site) && classes.rowActive)}
            onClick={() => browser.openSite(site)}
        >
            <Avatar
                size={20}
                shape='square'
                color='colorful'
                name={site.title}
                image={site.logo ? { src: site.logo } : undefined}
            />
            <span className={classes.name}>{site.title}</span>
        </button>
    )

    // current site is shown in its own section (only without search)
    const otherSites = browser.currentSite && !browser.siteSearch ?
        browser.sites.items.filter(site => !isSameSite(site, browser.currentSite))
        :
        browser.sites.items

    const isEmpty = !browser.loading && !browser.error &&
        browser.subsites.length + browser.libraries.length + browser.folders.length + browser.files.length === 0

    return (
        <Dialog
            open={props.open}
            onOpenChange={(ev, data) => props.onOpenChange?.(ev, { open: data.open })}
        >
            <DialogSurface className={classes.surface}>
                <DialogBody>
                    <DialogTitle
                        action={
                            <Button
                                appearance='subtle'
                                aria-label={boostUiStrings.Common.cancel}
                                icon={<DismissRegular fontSize={24} />}
                                onClick={(ev) => props.onOpenChange?.(ev, { open: false })}
                            />
                        }
                    >
                        {props.title ?? strings.title}
                    </DialogTitle>
                    <DialogContent className={classes.content}>
                        {/* sites */}
                        <nav className={classes.nav}>
                            <SearchBox
                                placeholder={strings.searchSites}
                                value={browser.siteSearch}
                                onChange={(_, data) => browser.setSiteSearch(data.value)}
                            />
                            <div className={classes.navList}>
                                {browser.currentSite && !browser.siteSearch &&
                                    <>
                                        <Caption1Strong className={classes.sectionTitle}>{strings.currentSite}</Caption1Strong>
                                        {renderSite(browser.currentSite)}
                                    </>
                                }
                                <Caption1Strong className={classes.sectionTitle}>{strings.sites}</Caption1Strong>
                                {browser.sites.loading ?
                                    <Spinner size='tiny' className={classes.message} />
                                    :
                                    otherSites.length ?
                                        otherSites.map(renderSite)
                                        :
                                        <div className={classes.message}>{strings.noSites}</div>
                                }
                            </div>
                        </nav>
                        {/* content of the current location */}
                        <section className={classes.main}>
                            <div className={classes.toolbar}>
                                <Breadcrumb size='medium' className={classes.breadcrumb}>
                                    {location &&
                                        <BreadcrumbItem>
                                            <BreadcrumbButton
                                                icon={<GlobeRegular />}
                                                current={!location.library}
                                                onClick={() => browser.navigateTo(-1)}
                                            >
                                                {location.site.title}
                                            </BreadcrumbButton>
                                        </BreadcrumbItem>
                                    }
                                    {location?.library &&
                                        <>
                                            <BreadcrumbDivider />
                                            <BreadcrumbItem>
                                                <BreadcrumbButton
                                                    icon={<LibraryRegular />}
                                                    current={location.folders.length === 0}
                                                    onClick={() => browser.navigateTo(0)}
                                                >
                                                    {location.library.title}
                                                </BreadcrumbButton>
                                            </BreadcrumbItem>
                                        </>
                                    }
                                    {location?.folders.map((folder, index) =>
                                        <React.Fragment key={folder.serverRelativeUrl}>
                                            <BreadcrumbDivider />
                                            <BreadcrumbItem>
                                                <BreadcrumbButton
                                                    icon={<FolderRegular />}
                                                    current={index === location.folders.length - 1}
                                                    onClick={() => browser.navigateTo(index + 1)}
                                                >
                                                    {folder.name}
                                                </BreadcrumbButton>
                                            </BreadcrumbItem>
                                        </React.Fragment>
                                    )}
                                </Breadcrumb>
                                <SearchBox
                                    size='small'
                                    placeholder={strings.filter}
                                    value={browser.filter}
                                    onChange={(_, data) => browser.setFilter(data.value)}
                                />
                            </div>
                            <div className={classes.list} role='list'>
                                <div className={mergeClasses(classes.row, classes.headerRow)} role='presentation'>
                                    <span />
                                    <span>{strings.name}</span>
                                    <span className={classes.meta}>{strings.modified}</span>
                                    <span className={classes.meta}>{strings.size}</span>
                                </div>
                                {browser.loading ?
                                    <Spinner className={classes.message} />
                                    :
                                    browser.error ?
                                        <div className={classes.message}>{strings.error}</div>
                                        :
                                        <>
                                            {browser.subsites.map(site =>
                                                <button
                                                    key={site.url}
                                                    type='button'
                                                    role='listitem'
                                                    className={classes.row}
                                                    title={site.url}
                                                    onClick={() => browser.openSite(site)}
                                                >
                                                    <span className={classes.icon}><GlobeRegular /></span>
                                                    <span className={classes.name}>{site.title}</span>
                                                    <span className={classes.meta}>{strings.subsite}</span>
                                                    <span className={classes.meta} />
                                                </button>
                                            )}
                                            {browser.libraries.map(library =>
                                                <button
                                                    key={library.id}
                                                    type='button'
                                                    role='listitem'
                                                    className={classes.row}
                                                    title={library.description || library.title}
                                                    onClick={() => browser.openLibrary(library)}
                                                >
                                                    <span className={classes.icon}><LibraryRegular /></span>
                                                    <span className={classes.name}>{library.title}</span>
                                                    <span className={classes.meta}>{strings.library}</span>
                                                    <span className={classes.meta}>{library.itemCount ?? ''}</span>
                                                </button>
                                            )}
                                            {browser.folders.map(folder =>
                                                <button
                                                    key={folder.serverRelativeUrl}
                                                    type='button'
                                                    role='listitem'
                                                    className={classes.row}
                                                    onClick={() => browser.openFolder(folder)}
                                                >
                                                    <span className={classes.icon}><FolderRegular /></span>
                                                    <span className={classes.name}>{folder.name}</span>
                                                    <span className={classes.meta}>{formatDate(folder.modified)}</span>
                                                    <span className={classes.meta}>{folder.itemCount ?? ''}</span>
                                                </button>
                                            )}
                                            {browser.files.map(file => {
                                                const accepted = browser.isAccepted(file.name)
                                                const isSelected = selected?.serverRelativeUrl === file.serverRelativeUrl

                                                return (
                                                    <button
                                                        key={file.serverRelativeUrl}
                                                        type='button'
                                                        role='listitem'
                                                        aria-selected={isSelected}
                                                        disabled={!accepted}
                                                        className={mergeClasses(
                                                            classes.row,
                                                            isSelected && classes.rowSelected,
                                                            !accepted && classes.rowDisabled
                                                        )}
                                                        title={file.name}
                                                        onClick={() => browser.setSelected(file)}
                                                        onDoubleClick={(ev) => confirm(ev, file)}
                                                    >
                                                        <span className={classes.icon}>
                                                            <FileIcon fileName={file.name} size={20} className={classes.fileIcon} />
                                                        </span>
                                                        <span className={classes.name}>{file.name}</span>
                                                        <span className={classes.meta}>{formatDate(file.modified)}</span>
                                                        <span className={classes.meta}>{formatSize(file.size)}</span>
                                                    </button>
                                                )
                                            })}
                                            {isEmpty &&
                                                <div className={classes.message}>
                                                    {browser.filter ? strings.noResults : location?.library ? strings.emptyFolder : strings.noLibraries}
                                                </div>
                                            }
                                        </>
                                }
                            </div>
                        </section>
                    </DialogContent>
                    <DialogActions fluid>
                        <span className={classes.selection} title={selected?.url}>
                            {selected ?
                                selected.name
                                :
                                browser.acceptedExtensions.length > 0 &&
                                    strings.allowedTypes.replace('{0}', browser.acceptedExtensions.map(ext => `.${ext}`).join(', '))
                            }
                        </span>
                        <Button appearance='secondary' onClick={(ev) => props.onOpenChange?.(ev, { open: false })}>
                            {boostUiStrings.Common.cancel}
                        </Button>
                        <Button appearance='primary' disabled={!selected} onClick={(ev) => confirm(ev)}>
                            {strings.select}
                        </Button>
                    </DialogActions>
                </DialogBody>
            </DialogSurface>
        </Dialog>
    )
}
