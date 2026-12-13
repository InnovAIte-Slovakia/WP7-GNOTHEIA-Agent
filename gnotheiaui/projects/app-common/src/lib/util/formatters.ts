// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { ValueFormatterFunc } from 'ag-grid-community';
import { FormatterService } from '@gdf/ng-base/services/formatter.service';
import { EnvInfoService, ExtraModuleInjector } from '@gjax/ng-core';
import { FORMATTERS, TranslateService } from '@gjax/ng-translate';
import bytes from 'bytes';
import dayjs from 'dayjs';
import { isFunction, isString } from 'lodash-es';

let _i18n: TranslateService;
const i18n = () => _i18n || (_i18n = ExtraModuleInjector.get(TranslateService));

let _defCurr: string;
const defCurr = () => {
  if (!_defCurr) {
    _defCurr = ExtraModuleInjector.get<EnvInfoService>(EnvInfoService).envInfo?.bl?.defaultCurrency?.code || 'EUR';
  }
  return _defCurr;
};

type ICurrency = string | { code: string };
type ICurrencyCB = ICurrency | ((data: any) => ICurrency); // abbrer | enum item | callback

// ---------------------- patch FormatterService (for ag-grid usage) ------------------

declare module '@gdf/ng-base/services/formatter.service' {

  interface FormatterService {
    address: ValueFormatterFunc,
    bank: ValueFormatterFunc,
    bankNoIban: ValueFormatterFunc,
    ibanSpaces: ValueFormatterFunc,
    array: ValueFormatterFunc,
    amountFactory: (cb: ICurrencyCB, minPlaces, maxPlaces) => ValueFormatterFunc,
    /** default currency, 2 places */
    amount: ValueFormatterFunc,
    percent: ValueFormatterFunc,
    percent2Places: ValueFormatterFunc,
    codeWithName: (codeProp?: string, nameProp?: string) => ValueFormatterFunc,
    duration: ValueFormatterFunc,
    dateToNow: ValueFormatterFunc,
    dateFromNow: ValueFormatterFunc,
    userFullName: ValueFormatterFunc,
    number2Places: ValueFormatterFunc,
    translate: ValueFormatterFunc,
  }
}

FormatterService.prototype.address = ({ value }) => formatAddress(value);
FormatterService.prototype.bank = ({ value }) => formatBank(value);
FormatterService.prototype.bankNoIban = ({ value }) => formatBank(value, true);
FormatterService.prototype.ibanSpaces = ({ value }) => formatIban(value);
FormatterService.prototype.array = ({ value }) => formatArray(value);
FormatterService.prototype.amountFactory = (cb: ICurrencyCB, minPlaces, maxPlaces) => ({ data, value }) => {
  const curr = isFunction(cb) ? cb(data) : cb;
  return formatAmount(value, curr, minPlaces, maxPlaces);
};
FormatterService.prototype.amount = ({ value }) => formatAmount(value, null, 2, 2); // with default currency, 2 places
FormatterService.prototype.percent = ({ value }) => formatPercent(value);
FormatterService.prototype.percent2Places = ({ value }) => formatPercent(value, 2, 2);
FormatterService.prototype.codeWithName = (codeProp = 'code', nameProp = 'name') => ({ value }) => formatCodeWithName(value, codeProp, nameProp);
FormatterService.prototype.duration = ({ value }) => formatDuration(value);
FormatterService.prototype.dateToNow = ({ value }) => formatDateToNow(value);
FormatterService.prototype.dateFromNow = ({ value }) => formatDateFromNow(value);
FormatterService.prototype.userFullName = ({ value }) => formatUserFullName(value);
FormatterService.prototype.number2Places = ({ value }) => formatNumber2Places(value);
FormatterService.prototype.translate = ({ value }) => formatTranslate(value);


// ----------------------  patch ng-translate FORMATTERS (for format pipe) ---------------------
Object.assign(FORMATTERS, {
  address: (value) => formatAddress(value),
  bank: (value, dictionary, noIban) => formatBank(value, noIban),
  ibanSpaces: (value) => formatIban(value),
  array: (arr, dictionary, locale, prop, separator) => formatArray(arr, prop, separator),
  amount: (value, dictionary, locale, curr: ICurrency = null, minPlaces = 2, maxPlaces = 2) => formatAmount(value, curr, minPlaces, maxPlaces),
  percent: (value) => formatPercent(value),
  percent2Places: (value) => formatPercent(value, 2, 2),
  codeWithName: (value, codeProp, nameProp) => formatCodeWithName(value, codeProp, nameProp),
  duration: (value) => formatDuration(value),
  dateToNow: (value) => formatDateToNow(value),
  dateFromNow: (value) => formatDateFromNow(value),
  userFullName: (value) => formatUserFullName(value),
  number2Places: (value) => formatNumber2Places(value),
  translate: (value) => formatTranslate(value),
  bytes: (value) => formatBytes(value),
});


// ----------------------------  FORMATTERS IMPL ----------------------------


export function formatAddress(address) {
  if (!address) { return ''; }

  const { street, number, postalCode, city, country } = address;
  return [
    [street, number].filter(Boolean).join(' '),
    [postalCode, city].filter(Boolean).join(' '),
    country?.name,
  ].filter(Boolean).join(', ');
}

export function formatBank(bank, noIban?: boolean,) {
  if (!bank) { return ''; }

  const { iban, bicSwift, bankCode, accountPrefix, accountNumber } = bank;
  const detail = [
    [[accountPrefix, accountNumber].filter(Boolean).join('-'), bankCode?.code].filter(Boolean).join('/'),
    bicSwift ? `${i18n().translate('bicSwift')}: ${bicSwift}` : null,
  ].filter(Boolean).join('; ');

  return noIban ? detail : `${iban} (${detail})`;
}

export function formatAmount(value: number, curr: ICurrency, maxPlaces?, minPlaces?) {
  if (value == null) return;

  curr = curr || defCurr(); // TODO: default currency
  const currency = isString(curr) ? curr : curr.code;
  return value == null ? '' : new Intl.NumberFormat(i18n().lang, {
    style: 'currency',
    currency,
    minimumFractionDigits: minPlaces != null ? minPlaces : (maxPlaces || 0),
    maximumFractionDigits: maxPlaces == null ? 15 : undefined
  }).format(value);

}

export function formatArray(arr, prop = 'name', separator = ', ') {
  if (!arr) { return ''; }
  return arr.map((i) => i[prop]).join(separator);
}

export function formatPercent(value, maxPlaces = null, minPlaces = null) {
  if (!value) { return ''; }
  return i18n().format(value, 'number', maxPlaces, minPlaces, 'percent');
}

export function formatUserFullName(user) {
  return user ? `${user.firstName} ${user.lastName}` : '';
}

export function formatCodeWithName(value, codeProp = 'code', nameProp = 'name') {
  return value == null ? '' : `${value[codeProp]} - ${value[nameProp]}`;
}

export function formatIban(value) {
  if (!value) { return ''; }

  return value.split('').map((char, ix) => (ix !== 0 && ix % 4 === 0) ? ` ${char}` : char).join(''); // IbanSpacesPipe
}

export function formatDuration(value) {
  if (value == null || value == '') { return ''; }
  // supports value as number of milliseconds or 'PT5.320S'
  const durationMs = dayjs.duration(value).asMilliseconds();
  if (durationMs <= 1000) {
    return `${i18n().format(durationMs, 'number2Places')} ${i18n().translate('milliseconds')}`;
  } else if (durationMs <= 60000) {
    return `${i18n().format(durationMs / 1000, 'number2Places')} ${i18n().translate('seconds')}`;
  } else {
    return dayjs.duration(value).humanize();
  }
}

export function formatDateToNow(value) {
  if (value == null) { return ''; }
  return dayjs(value).toNow(true);
}

export function formatDateFromNow(value) {
  if (value == null) { return ''; }
  return dayjs(value).fromNow();
}

export function formatNumber2Places(value) {
  if (!value) { return ''; }
  return i18n().format(value, 'number', 2, 2);
}

export function formatTranslate(value) {
  if (!value) { return ''; }
  return i18n().translate(value);
}

export function formatBytes(value) {
  if (!value) { return ''; }
  return bytes(value);
}
