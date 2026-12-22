import React from 'react';

import { Dropdown, Option } from '@fluentui/react-components';

import { setHeadingLevel } from 'roosterjs-content-model-api';
import { useIconStyles } from './useIconStyles';

import { IconButtonProps } from './IconButtons.types';
import boostUiStrings from 'BoostUiStrings'

export type HeadingLevelProps = IconButtonProps & {
    headingLevel: 0 | 1 | 2 | 3 | 4 | 5;
}

type ChoiceOptionType = {
    label: string;
    value: string;
}

const getHeadingLevelOptions = (): ChoiceOptionType[] => [
    { label: boostUiStrings.FluentEditor.normal, value: "0" },
    ...[1, 2, 3, 4, 5].map(level => ({ label: boostUiStrings.FluentEditor.heading.replace('{0}', String(level)), value: String(level) })),
];

export const HeadingLevel: React.FC<HeadingLevelProps> = ({ editor, headingLevel = "0", handleChange, size }) => {

    const dropdownRef = React.useRef<HTMLButtonElement>(null)
    const styles = useIconStyles()
    
    const value = React.useMemo(() => {
        return getHeadingLevelOptions().find(l => +l.value === +headingLevel)?.label
    },[headingLevel])

    return (
        <Dropdown
            ref={dropdownRef}
            size={size}
            appearance="filled-lighter"
            className={styles.dropdown}
            value={value || ""}
            selectedOptions={[headingLevel?.toString()]}
            onOptionSelect={(_, data) => {
                setHeadingLevel(editor, parseInt(data.optionValue ?? "0") as HeadingLevelProps["headingLevel"]);
                handleChange?.();

                // remove focus from dropdown
                dropdownRef?.current?.blur();

                // set focus back to editor
                editor?.focus?.();
            }}
            button={{
                className : styles.buttonContent,
            }}
            aria-invalid={false}
        >
            {/* <For each={headingLevelOptions}> */}
                {getHeadingLevelOptions().map((option) => (
                    <Option 
                    key={`${option.value}`} 
                    value={`${option.value}`}
                    >
                        {option.label ?? ""}
                    </Option>
                ))}
            {/* </For> */}
        </Dropdown>
    );

}