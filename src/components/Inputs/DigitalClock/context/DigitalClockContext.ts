import {createContext, useContext} from 'react'
import { DigitalClockProps, TimeOption, TimeView12Hours, TimeViewOptions } from '../components/DigitalClock/DigitalClock.types';
import { TimeValues12Hours } from '@/utilities/Time/types';

export type DigitalClockContextValues = Pick<DigitalClockProps, 'use12Hours' | 'isMultiSection' | 'strings' | 'min' | 'max'> & {
    options: TimeViewOptions;
    values: TimeValues12Hours;
    setTimeValues: (ev: React.MouseEvent<HTMLButtonElement> | React.MouseEvent<HTMLAnchorElement>, section: TimeView12Hours, value: TimeOption) => void;
}

export const DigitalClockContext = createContext<DigitalClockContextValues>(null)

export const DigitalClockProvider = DigitalClockContext.Provider

export const useDigitalClockContext = () => useContext(DigitalClockContext)