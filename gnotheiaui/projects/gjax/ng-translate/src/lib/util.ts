import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
dayjs.extend(customParseFormat);

import { isPlainObject } from 'lodash-es';

export const FORMATTERS = {
  //  moment(value, moment.ISO_8601, true), daysjs does not export ISO_8601 format
  date: (value, dictionary) => value && dayjs(value).format(dictionary.dateDisplayFormat),
  dateTime: (value, dictionary) => value && dayjs(value).format(dictionary.dateTimeDisplayFormat),
  time: (value, dictionary) => value && dayjs(value).format(dictionary.timeDisplayFormat),
  number: (value: number, dictionary, locale, maxPlaces?, minPlaces?: number, style?: Intl.NumberFormatOptions['style']) =>
    (value || 0).toLocaleString(locale, {
      style,
      minimumFractionDigits: minPlaces != null ? minPlaces : (maxPlaces || 0),
      maximumFractionDigits: maxPlaces == null ? 15 : undefined // AR big number (15) to override locale default, if wee need specify small-do it explicitely
    }),
  numberOrEmpty: (value: number, dictionary, locale, maxPlaces?, minPlaces?: number) => {
    if (!value && value !== 0) { return ''; }
    return FORMATTERS.number(value, dictionary, locale, maxPlaces, minPlaces);
  },
  currency: (value, dictionary, locale) => {
    if (value.value == null) { return ''; }
    return `${value.value.toLocaleString(locale)} ${dictionary[value.currency] || value.currency}`;
  },
  default: (value) => value && value.toString() || '',
  boolean: (value, dictionary) => value ? dictionary.yes : dictionary.no,
};

export function format(locale, dictionary, value, formatter?, ...formatterArgs): string {

  let formatterFn: (value, dictionary?, locale?, ...formatterArgs) => string = FORMATTERS.default;

  if (formatter) {
    if (!(formatter in FORMATTERS)) { throw new Error(`unknown formatter ${formatter}`); }
    formatterFn = FORMATTERS[formatter];
  } else if (isCurr(value)) {
    formatterFn = FORMATTERS.currency;
  } else if (typeof value === 'number') {
    formatterFn = FORMATTERS.number;
  } else if (dayjs(value, 'YYYY-MM-DD', true).isValid()) {
    formatterFn = FORMATTERS.date;
  }

  return formatterFn(value, dictionary, locale, ...formatterArgs);
}

function isCurr(v) {
  return isPlainObject(v) && ('value' in v) && ('currency' in v);
}
