export function getTimezoneOffset(date: Date, timeZone: string): number {
  
    const reg = new RegExp('\/|, |:', 'gm')
    // Abuse the Intl API to get a local ISO 8601 string for a given time zone.
    const iso: string[] = date.toLocaleString('en-US', { timeZone, hour12: false }).split(reg)

    const fakeYear = iso[2].padStart(2, '0')
    const fakeDay = iso[1].padStart(2, '0')
    const fakeMonth = iso[0].padStart(2, '0')
    const fakeHours = iso[3] === '24' ? '00' : iso[3].padStart(2, '0')
    const fakeMin = iso[4].padStart(2, '0')
    const fakeSec = iso[5].padStart(2, '0')
    const fakeMilisec = date.getMilliseconds().toString().padStart(3, '0')
    
    const isofakeDate = fakeYear + '-' + fakeMonth + '-' + fakeDay + 'T' + fakeHours + ':' +  fakeMin + ':' + fakeSec + '.' + fakeMilisec + 'Z'
  
    // Lie to the Date object constructor that it's a UTC time.
    const fakeDate: Date = new Date(isofakeDate)

    // Return the difference in timestamps, as minutes
    // Positive values are West of GMT, opposite of ISO 8601
    // this matches the output of `Date.getTimeZoneOffset`
    const timezoneOffset: number = -(fakeDate.valueOf() - date.valueOf()) / 60 / 1000

    return timezoneOffset
  }
