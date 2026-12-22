/** Helpers of the formatter engine. No dependencies. */

export const booleanIsTrue = (value: unknown): boolean =>
  value === true || value === 1 || value === 'true' || value === '1';

export const isValidDate = (value: string | Date | null | undefined): boolean => {
  if (value === null || value === undefined || value === '') return false;
  return new Date(value as string).toString() !== 'Invalid Date';
};

function dateToUTCDate(date: Date): Date {
  return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes(), date.getSeconds(), date.getMilliseconds()));
}

/** Offset of an IANA time zone in minutes (same sign as Date.getTimezoneOffset) */
export function getTimezoneOffset(date: Date, timeZone: string): number {
  const parts = date.toLocaleString('en-US', { timeZone, hour12: false }).split(/\/|, |:/gm);
  const [month, day, year, hours, minutes, seconds] = parts;
  const iso = `${year.padStart(4, '0')}-${month.padStart(2, '0')}-${day.padStart(2, '0')}T${hours === '24' ? '00' : hours.padStart(2, '0')}:${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}.${date.getMilliseconds().toString().padStart(3, '0')}Z`;
  return -(new Date(iso).valueOf() - date.valueOf()) / 60 / 1000;
}

/**
 * Shifts a date to the wall-clock time of the SharePoint web's time zone,
 * so that formatter expressions see the same values as in SharePoint.
 */
export function convertTimezoneLocalToSPServer(date: string | Date, timeZone?: string): string | undefined {
  if (!date) return undefined;
  const dateUTC = dateToUTCDate(new Date(date));
  if (!timeZone) return dateUTC.toISOString();
  const offset = getTimezoneOffset(dateUTC, timeZone) * 60 * 1000;
  return new Date(dateUTC.valueOf() + offset).toISOString();
}

export const getGlobalWindow = (): any => (typeof window !== 'undefined' ? window : undefined);
