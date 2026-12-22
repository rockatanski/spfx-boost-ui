import { CountryCode } from "libphonenumber-js/min";

export type CountryFlagProps = React.HTMLAttributes<HTMLSpanElement> & {
    countryCode: CountryCode | string;
    size?: number;
}