// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { format } from '@gjax/ng-translate';
import dayjs from 'dayjs';

const today = dayjs().date(27); //to know which is D and which M

export const dictionary = {

  // ============== CLDR ==============
  dateMontYearDisplayFormat: 'M/YYYY',
  dateMontYearParseFormat: 'M/YYYY',
  dateDisplayFormat: 'D/M/YYYY',
  dateParseFormats: 'D/M/YYYY; DDMMYYYY',
  dateTimeDisplayFormat: 'D/M/YYYY hh:mm:ss A',
  dateTimeParseFormat: 'D/M/YYYY HH:mm:ss',
  timeDisplayFormat: 'HH:mm:ss',
  timeParseFormat: 'HH:mm:ss',

  // ============== ERROR ==============
  unexpectedErrorWhileLoadingApplication: 'An unexpected error has oocured while loading applicaton. Please reload the page.',
  unexpectedError: 'An unexpected error has oocured',
  errorReport: 'Error report',
  warning: 'Warning',
  question: 'Confirmation',
  msgUnsavedChangesHtml: 'Page contains unsaved changes.<br>Do you really want to leave the page?',
  msg503: 'The server is unavailable (please try again later).',
  httpError: (status, statusText) => {
    let msg = 'HTTP error';
    if (status || statusText) {
      msg += ` (${[status, statusText].filter(Boolean).join(' - ')})`;
    }
    return msg;
  },

  // ============== VALIDATION ==============
  valiRequired: 'Field is required',
  valiEmail: 'Email is not valid',
  valiUrl: 'URL is not valid',
  valiMinimum: (min) => `Minimal value is ${f(min)}`,
  valiMaximum: (max) => `Maximum value is ${f(max)}`,
  valiMinimumDateTime: (min) => `Minimal value is ${format('en', dictionary, min, 'dateTime')}`,
  valiMaximumDateTime: (max) => `Maximum value is ${format('en', dictionary, max, 'dateTime')}`,
  valiMinLength: (requiredLength) => `Minimum length is ${requiredLength}`,
  valiMaxLength: (requiredLength) => `Maximum length is ${requiredLength}`,
  valiDate: (value) => `Incorrect date format (example: ${today.format('D/M/YYYY')}, ${today.format('DDMMYYYY')})`,
  valiDateMonthYear: (value) => `Incorrect date format (example:  ${today.format('D/M/YYYY')}, ${today.format('DDMMYYYY')})`,
  valiTime: (value) => 'Incorrect time format (example: 08:30:00)',
  valiYear: (value) => 'Incorrect year format (example: 2017)',
  valiInteger: (value) => 'The value must be an integer',
  valiPattern: (pattern) => `Expected format ${pattern}`,
  valiItem: (value) => 'Invalid item',
  valiPatternNoHint: 'The value entered is not valid.',
  valiRequiredTrue: 'The field must be checked',

  //  ============== COMPONENTS ==============
  error: 'Error',
  internalError: 'Internal application error',
  errNonRecoverableSupplementaryText: 'Please reload the page otherwise it may not work correctly.',
  downloadReport: 'Save report',
  close: 'Close',
  reloadPage: 'Reload',
  msgSessionExpires: (minutes) => `Session will expire in ${f(minutes)} min. Click for refresh.`,
  yes: 'Yes',
  no: 'No',
  ok: 'OK',
  leavePage: 'Leave',
  stayOnPage: 'Stay',

  page: 'Page',
  prev: 'Previous',
  next: 'Next'
};

function f(...args) {
  return (format as (...formatArgs: any[]) => string).call(null, 'en', dictionary, ...args);
}
