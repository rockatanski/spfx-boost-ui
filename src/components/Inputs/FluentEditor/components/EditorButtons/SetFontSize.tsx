import React from 'react';

import { Button, Dropdown, Option, Tooltip } from '@fluentui/react-components';

import { changeFontSize, setFontSize, setSpacing } from 'roosterjs-content-model-api';
import { useIconStyles } from './useIconStyles';

import { FontDecreaseRegular, FontIncreaseRegular } from '@fluentui/react-icons';
import { IconButtonProps } from './IconButtons.types';
import boostUiStrings from 'BoostUiStrings'

export type HeadingLevelProps = IconButtonProps & {
    fontSize: string;
}

const FontSizesOptions = ["8pt", "9pt", "10pt", "11pt", "12pt", "14pt", "16pt", "18pt", "20pt", "24pt", "36pt", "54pt", "72pt"];

export const SetFontSizeFormatter: React.FC<HeadingLevelProps> = (props) => {
    const { editor, fontSize = "12pt", handleChange, size, tooltipShowDelay } = props

    const styles = useIconStyles()

    const [selectedFontSize, setSelectedFontSize] = React.useState<string[]>([fontSize])

    React.useEffect(() => {
        if (fontSize) {
            setSelectedFontSize([fontSize])
        }
    }, [fontSize])

    const selectedValue = selectedFontSize?.[0] || "12pt"

    return (
        <>
            <Dropdown
                size={size}
                appearance="filled-lighter"
                className={styles.dropdown}
                value={selectedValue}
                selectedOptions={selectedFontSize}
                onOptionSelect={(_, data) => {
                    setSelectedFontSize([`${data.optionValue}`]);
                    // setSpacing(editor, `${data.optionValue}`);
                    setFontSize(editor, `${data.optionValue}`); 

                    editor?.focus?.();
                }}
                listbox={{
                    style: {
                        maxHeight: "200px", 
                        overflowY: "auto",
                    },

                }}
                button={{
                    className : styles.buttonContent,
                }}
                aria-invalid={false}
            >
                {FontSizesOptions.map((fontSizeOption) => (<Option key={fontSizeOption} value={`${fontSizeOption}`} text={`${fontSizeOption}`}>{fontSizeOption}</Option>))}
            </Dropdown>
            <Tooltip 
                content={boostUiStrings.FluentEditor.increaseFontSize} 
                relationship='label' 
                showDelay={tooltipShowDelay}
            >
                <Button
                    aria-label={boostUiStrings.FluentEditor.increaseFontSize}
                    icon={<FontIncreaseRegular className={styles.icon} />}
                    onClick={() => {
                        changeFontSize(editor, "increase"); 
                        setSpacing(editor, selectedValue);

                        // focus
                        editor?.focus?.();
                    }}
                    size={size}
                    appearance="subtle"
                />
            </Tooltip>

            <Tooltip 
                content={boostUiStrings.FluentEditor.decreaseFontSize} 
                relationship='label' 
                showDelay={tooltipShowDelay}
            >
            <Button
                aria-label={boostUiStrings.FluentEditor.decreaseFontSize}
                icon={<FontDecreaseRegular className={styles.icon} />}
                onClick={() => {
                    changeFontSize(editor, "decrease"); 
                    setSpacing(editor, selectedValue);

                    // focus
                    editor?.focus?.();
                }}
                size={size}
                appearance="subtle"
            />
            </Tooltip>
        </>
    );

}