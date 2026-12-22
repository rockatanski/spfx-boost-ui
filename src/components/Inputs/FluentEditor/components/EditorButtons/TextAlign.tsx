import React from 'react';

import { Button, Menu, MenuItemRadio, MenuList, MenuPopover, MenuTrigger, Tooltip } from '@fluentui/react-components';
import { TextAlignCenterRegular, TextAlignJustifyRegular, TextAlignLeftRegular, TextAlignRightRegular } from '@fluentui/react-icons';

import { setAlignment } from 'roosterjs-content-model-api';
import { useIconStyles } from './useIconStyles';

import { IconButtonProps } from './IconButtons.types';
import boostUiStrings from 'BoostUiStrings'

export type TextAlignProps = IconButtonProps & {
    textAlign: string;
}

type TextAlignOptions = 'left' | 'right' | 'center' | 'justify';

export const TextAlign: React.FC<TextAlignProps> = (props) => {
    const { editor, handleChange, textAlign, size, tooltipShowDelay } = props

    const styles = useIconStyles()

    const formattedTextAlign = textAlign === "start" ? "left" : textAlign === "end" ? "right" : textAlign
 
    return (
        <Menu
            checkedValues={{
                alignment: formattedTextAlign ? [formattedTextAlign] : []
            }}
            onCheckedValueChange={(_, data) => {

                const alignmentText = data.checkedItems?.[0] as TextAlignOptions

                setAlignment(editor, alignmentText)
            }}>
            <MenuTrigger disableButtonEnhancement>
                <Tooltip content={boostUiStrings.FluentEditor.textAlignment} relationship='label' showDelay={tooltipShowDelay}>
                    <Button icon={{
                        children: (
                            formattedTextAlign === "left" ? 
                            <TextAlignLeftRegular className={styles.icon} />
                            :
                            formattedTextAlign === "center" ?
                            <TextAlignCenterRegular className={styles.icon} />
                            :
                            formattedTextAlign === "right" ?
                            <TextAlignRightRegular className={styles.icon} />
                            :
                            formattedTextAlign === "justify" ?
                            <TextAlignJustifyRegular className={styles.icon} />
                            :
                            null
                        ),
                    }}
                        size={size}
                        appearance="subtle"
                    />
                </Tooltip>
            </MenuTrigger>
            <MenuPopover className={styles.menuPopover}>
                <MenuList>
                        <MenuItemRadio
                            aria-label={boostUiStrings.FluentEditor.justify}
                            icon={<TextAlignJustifyRegular className={styles.icon} />}
                            name={"alignment"}
                            value={"justify"}
                        />
                        <MenuItemRadio
                            aria-label={boostUiStrings.FluentEditor.alignLeft}
                            icon={<TextAlignLeftRegular className={styles.icon} />}
                            name={"alignment"}
                            value={"left"}
                        />
                        <MenuItemRadio
                            aria-label={boostUiStrings.FluentEditor.alignCenter}
                            icon={<TextAlignCenterRegular className={styles.icon} />}
                            name={"alignment"}
                            value={"center"}
                        />
                        <MenuItemRadio
                            aria-label={boostUiStrings.FluentEditor.alignRight}
                            icon={<TextAlignRightRegular className={styles.icon} />}
                            name={"alignment"}
                            value={"right"}
                        />
                </MenuList>
            </MenuPopover>
        </Menu>
    );

}