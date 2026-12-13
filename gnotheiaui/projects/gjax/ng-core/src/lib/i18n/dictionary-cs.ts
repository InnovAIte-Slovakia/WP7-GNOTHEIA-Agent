// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { format } from '@gjax/ng-translate';
import dayjs from 'dayjs';

const today = dayjs().date(27); //to know which is D and which M

export const dictionary = {

  // ============== CLDR ==============
  dateMontYearDisplayFormat: 'M. YYYY',
  dateMontYearParseFormat: 'M. YYYY',
  dateDisplayFormat: 'D. M. YYYY',
  dateParseFormats: 'D.M.YYYY; D. M. YYYY; DDMMYYYY',
  dateTimeDisplayFormat: 'D. M. YYYY HH:mm:ss',
  dateTimeParseFormat: 'D. M. YYYY HH:mm:ss',
  timeDisplayFormat: 'HH:mm:ss',
  timeParseFormat: 'HH:mm:ss',

  // ============== ERROR ==============
  unexpectedErrorWhileLoadingApplication: 'Nastala neočekávaná chyba při nahrávání aplikace, prosím obnovte stránku',
  unexpectedError: 'Nastala neočekávaná chyba aplikace',
  errorReport: 'Detail chyby',
  warning: 'Upozornění',
  question: 'Otazka',
  msgUnsavedChangesHtml: 'Na stránce jsou neuložené změny. <br> Opravdu chcete opustit stránku?',
  msg503: 'Server je nedostupný (opakujte prosím později).',
  httpError: (status, statusText) => {
    let msg = 'Chyba při komunikaci se serverem.';
    if (status || statusText) {
      msg += ` (${[status, statusText].filter(Boolean).join(' - ')})`;
    }
    return msg;
  },

  // ============== VALIDATION ==============
  valiRequired: 'Pole musí být vyplněno',
  valiEmail: 'Email není platný',
  valiUrl: 'Adresa URL není platná',
  valiMinimum: (min) => `Minimální hodnota je ${f(min)}`,
  valiMaximum: (max) => `Maximální hodnota je ${f(max)}`,
  valiMinimumDateTime: (min) => `Minimální hodnota je ${format('cs', dictionary, min, 'dateTime')}`,
  valiMaximumDateTime: (max) => `Minimální hodnota je ${format('cs', dictionary, max, 'dateTime')}`,
  valiMinLength: (requiredLength) => `Minimální délka je ${requiredLength}`,
  valiMaxLength: (requiredLength) => `Maximální délka je ${requiredLength}`,
  valiDate: (value) => `Neplatný formát dátumu (příklad: ${today.format('D.M.YYYY')}, ${today.format('DDMMYYYY')})`,
  valiDateMonthYear: (value) => `Neplatný formát dátumu (příklad:  ${today.format('D.M.YYYY')}, ${today.format('DDMMYYYY')})`,
  valiTime: (value) => 'Neplatný formát času (příklad: 08:30:00)',
  valiYear: (value) => 'Neplatný formát roku (příklad: 2017)',
  valiInteger: (value) => 'Hodnota musí být celé číslo',
  valiPattern: (pattern) => `Hodnota musí mít formát ${pattern}`,
  valiItem: (value) => 'Neplatná položka',
  valiPatternNoHint: 'Zadaná hodnota není platná.',
  valiRequiredTrue: 'Pole musí být zaškrtnuto',

  //  ============== COMPONENTS ==============
  error: 'Chyba',
  errorDialogTitle: 'Chyba',
  internalError: 'Neznámá chyba aplikace',
  errNonRecoverableSupplementaryText: 'Obnovte stránku, jinak nemusí fungovat správně.',
  downloadReport: 'Uložit report',
  close: 'Zavřít',
  reloadPage: 'Obnovit',
  msgSessionExpires: (minutes) => `Přihlášení vyprší za ${f(minutes)} min. Klikněte pro obnovení.`,
  yes: 'Ano',
  no: 'Ne',
  ok: 'OK',
  leavePage: 'Opustit',
  stayOnPage: 'Zůstat na stránce',

  page: 'Stránka',
  prev: 'Předešlá',
  next: 'Následující'

};

function f(...args) {
  return (format as (...formatArgs: any[]) => string).call(null, 'cs', dictionary, ...args);
}
