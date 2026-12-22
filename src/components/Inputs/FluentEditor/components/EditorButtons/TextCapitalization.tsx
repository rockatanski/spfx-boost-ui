import React from 'react';

import { Button, Menu, MenuItem, MenuList, MenuPopover, MenuTrigger, Tooltip } from '@fluentui/react-components';
import { TextCaseLowercaseRegular, TextCaseTitleRegular, TextCaseUppercaseRegular, TextEditStyleFilled, TextEffectsRegular } from '@fluentui/react-icons';

import { changeCapitalization } from 'roosterjs-content-model-api';
import { useIconStyles } from './useIconStyles';

import { IconButtonProps } from './IconButtons.types';
import boostUiStrings from 'BoostUiStrings'

export type TextCapitalizationProps = IconButtonProps

export const TextCapitalization: React.FC<TextCapitalizationProps> = ({ editor, handleChange, size }) => {

    const styles = useIconStyles()

    return (
        <Menu>
            <MenuTrigger disableButtonEnhancement>
                <Tooltip content={boostUiStrings.FluentEditor.capitalization} relationship='label'>
                    <Button
                        appearance="subtle"
                        icon={{
                            children: (
                                <TextEditStyleFilled className={styles.icon} />
                            ),
                        }}
                        size={size} 
                    />
                </Tooltip>
            </MenuTrigger>
            <MenuPopover className={styles.menuPopover}>
                <MenuList>
                    <Tooltip content={boostUiStrings.FluentEditor.capitalizeSentence} relationship='label'>
                    <MenuItem
                        aria-label={boostUiStrings.FluentEditor.capitalizeSentence}
                        icon={<TextCaseTitleRegular className={styles.icon} />}
                        onClick={() => {
                            changeCapitalization(editor, "sentence", "en-US");
                            handleChange?.();
                        }}
                    />
                    </Tooltip>
                    <Tooltip content={boostUiStrings.FluentEditor.upperCase} relationship='label'>
                    <MenuItem
                        aria-label={boostUiStrings.FluentEditor.upperCase}
                        icon={<TextCaseUppercaseRegular className={styles.icon} />}
                        onClick={() => {
                            changeCapitalization(editor, "upperCase", "en-US");
                            handleChange?.();
                        }}
                    />
                    </Tooltip>
                    <Tooltip content={boostUiStrings.FluentEditor.lowerCase} relationship='label'>
                    <MenuItem
                        aria-label={boostUiStrings.FluentEditor.lowerCase}
                        icon={<TextCaseLowercaseRegular className={styles.icon} />}
                        onClick={() => {
                            changeCapitalization(editor, "lowerCase", "en-US");
                            handleChange?.();
                        }}
                    />
                    </Tooltip>
                    <Tooltip content={boostUiStrings.FluentEditor.capitalizeWords} relationship='label'>
                    <MenuItem
                        aria-label={boostUiStrings.FluentEditor.capitalizeWords}
                        icon={<TextEffectsRegular className={styles.icon} />}
                        onClick={() => {
                            changeCapitalization(editor, "capitalize", "en-US");
                            handleChange?.();
                        }}
                    />
                    </Tooltip>
                </MenuList>
            </MenuPopover>
        </Menu>
    );

}