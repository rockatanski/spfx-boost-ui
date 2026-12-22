import { TimeValues, TimeValues12Hours } from '@/utilities/Time/types'

export type TimeChangeEvent = React.SyntheticEvent | Event

export type UseTimeValuesStateProps = {
    use12Hours?: boolean;
    value?: TimeValues;
    defaultValue?: TimeValues;
    min?: TimeValues;
    max?: TimeValues;
    onChange?: (ev: TimeChangeEvent, data: { value: TimeValues }) => void;
}

export type UseTimeValuesStateReturn = {
    values: TimeValues;
    values12Hours?: TimeValues12Hours;
    min: TimeValues;
    max: TimeValues;
    setValues: (ev: TimeChangeEvent, data: TimeValues) => void;
}

export type TimeValueLimits = {
    min: TimeValues;
    max: TimeValues;
}
