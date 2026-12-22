import React from "react";

import { tokens } from "@fluentui/react-components";

import * as Flags from "country-flag-icons/react/3x2"

import { CountryFlagProps } from "./CountryFlag.types";

export const CountryFlag: React.FC<CountryFlagProps> = (props) => {
    const { countryCode, size = 12, ...restProps } = props;

    const Flag = countryCode ? Flags[countryCode] : null;

    return (
        Flag ?
            <Flag
                style={{ 
                    width: 'auto', 
                    height: size, 
                    border: `1px solid ${tokens.colorNeutralStroke1}`,
                    borderRadius: tokens.borderRadiusSmall
                }} 
                {...restProps}
            />
            :
            null
    )
}