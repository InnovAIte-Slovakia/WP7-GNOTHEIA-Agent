import { InjectionToken } from '@angular/core';

/**
 * Optional provider letting the host application supply the display/parse formats of the
 * `dateControl` / `dateTimeControl` value accessors. When absent, the accessors fall back
 * to the `dateDisplayFormat` / `dateParseFormats` / `dateTimeDisplayFormat` /
 * `dateTimeParseFormat` dictionary entries (behaviour for other ng-core consumers).
 */
export interface IDateTimeFormatProvider {
  getFormats(): {
    dateDisplayFormat: string;
    dateParseFormats: string[];
    dateTimeDisplayFormat: string;
    dateTimeParseFormats: string[];
  };
}

export const DATE_TIME_FORMAT_PROVIDER = new InjectionToken<IDateTimeFormatProvider>('DATE_TIME_FORMAT_PROVIDER');
