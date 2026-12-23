/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { Button, Link, mergeClasses, Spinner } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'
import { DismissRegular, FolderOpenRegular } from '@fluentui/react-icons'

import boostUiStrings from 'BoostUiStrings'

import { useOpenLink } from '@/services'

import { FileIcon } from '../../../../Display/FileIcon'
import { SpFilePickerDialog } from '../SpFilePickerDialog/SpFilePickerDialog'
import { getSpFileFromUrl, getSpFilePickerLocationLinks, getSpFileViewerUrl } from '../../utils/spFilePickerLocation'

import type { SpFilePickerProps, SpFilePickerSlots } from './SpFilePicker.types'
import { useSpFilePicker } from './useSpFilePicker'
import { useSpFilePickerInnerStyles, useSpFilePickerStyles } from './useSpFilePickerStyles.styles'

/**
 * Selection of a SharePoint file, returns the absolute url of the file.
 * The file is selected in a dialog (all sites -> document libraries -> folders -> files)
 * and shown as tag (file name + location).
 */
export const SpFilePicker: ForwardRefComponent<SpFilePickerProps> = React.forwardRef((props, ref) => {
  const state = useSpFilePicker(props, ref as React.Ref<HTMLDivElement>)
  useSpFilePickerStyles(state)
  const classes = useSpFilePickerInnerStyles()
  const openLink = useOpenLink()
  assertSlots<SpFilePickerSlots>(state)

  const { value, file, disabled, canChange } = state
  const locationLinks = getSpFilePickerLocationLinks(file)

  return (
    <state.root>
      {value && (
        <div
          className={mergeClasses(classes.tag, disabled && classes.tagDisabled)}
          title={value}
          // click on the tag opens the file
          onClick={() => !disabled && openLink(getSpFileViewerUrl(value))}
        >
          {state.resolving
            ? <Spinner size="extra-tiny" />
            : <FileIcon fileName={file?.name ?? value} size={20} className={classes.icon} />}
          <span className={classes.text}>
            <Link
              className={classes.name}
              href={getSpFileViewerUrl(value)}
              target="_blank"
              rel="noopener noreferrer"
              appearance="subtle"
              disabled={disabled}
              onClick={(ev) => ev.stopPropagation()}
            >
              {file?.name ?? getSpFileFromUrl(value).name}
            </Link>
            {locationLinks.length > 0 && (
              <span className={classes.location}>
                {locationLinks.map((item, index) => (
                  <React.Fragment key={index}>
                    {index > 0 && <span className={classes.separator}>›</span>}
                    {item.url
                      ? (
                        <Link
                          className={classes.locationLink}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          disabled={disabled}
                          onClick={(ev) => ev.stopPropagation()}
                        >
                          {item.title}
                        </Link>
                      )
                      : item.title}
                  </React.Fragment>
                ))}
              </span>
            )}
          </span>
          {canChange && (
            <span className={classes.actions} onClick={(ev) => ev.stopPropagation()}>
              <Button
                size="small"
                appearance="transparent"
                icon={<DismissRegular />}
                aria-label={boostUiStrings.Common.filePicker.clear}
                title={boostUiStrings.Common.filePicker.clear}
                onClick={(ev) => state.setValue(ev, undefined)}
              />
            </span>
          )}
        </div>
      )}
      {/* select another file: opens the dialog in the folder of the selected file */}
      {value && canChange && (
        <Button
          appearance="subtle"
          icon={<FolderOpenRegular />}
          aria-label={boostUiStrings.Common.filePicker.change}
          title={boostUiStrings.Common.filePicker.change}
          onClick={(ev) => state.setOpen(ev, true)}
        />
      )}
      {!value && (
        <Button icon={<FolderOpenRegular />} disabled={!canChange} onClick={(ev) => state.setOpen(ev, true)}>
          {state.placeholder ?? boostUiStrings.Common.filePicker.placeholder}
        </Button>
      )}
      {state.open && (
        <SpFilePickerDialog
          open={state.open}
          context={state.context}
          web={state.web}
          defaultValue={file?.webUrl ? file : undefined}
          accept={state.accept}
          showNotAccepted={state.showNotAccepted}
          title={state.dialogTitle}
          onOpenChange={(ev, data) => state.setOpen(ev, data.open)}
          onChange={(ev, data) => state.setValue(ev, data.value.url, data.value)}
        />
      )}
    </state.root>
  )
})

SpFilePicker.displayName = 'SpFilePicker'
