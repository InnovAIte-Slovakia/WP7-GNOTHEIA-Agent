// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { format } from '@gjax/ng-translate';
import dayjs from 'dayjs';

const today = dayjs().date(27); //to know which is D and which M

export const dictionary = {

  // ============== CLDR ==============
  dateMontYearDisplayFormat: 'M. YYYY',
  dateMontYearParseFormat: 'M. YYYY',
  dateDisplayFormat: 'D. M. YYYY',
  dateParseFormats: 'D.M.YYYY; DD.MM.YYYY; DD.M.YYYY; D.MM.YYYY; DDMMYYYY',
  dateTimeDisplayFormat: 'D. M. YYYY HH:mm:ss',
  dateTimeParseFormat: 'D. M. YYYY HH:mm:ss',
  timeDisplayFormat: 'HH:mm:ss',
  timeParseFormat: 'HH:mm:ss',

  // ============== ERROR ==============
  unexpectedErrorWhileLoadingApplication: 'Nastala neočakávaná chyba pri načítavaní aplikácie, prosím obnovte stránku',
  unexpectedError: 'Nastala neočakávaná chyba aplikácie',
  errorReport: 'Detail chyby',
  warning: 'Upozornenie',
  question: 'Otázka',
  msgUnsavedChangesHtml: 'Na stránke sú neuložené zmeny.<br>Naozaj chcete opustiť stránku?',
  msg503: 'Server je nedostupný (opakujte neskôr prosím).',
  httpError: (status, statusText) => {
    let msg = 'Chyba pri komunikácii so serverom.';
    if (status || statusText) {
      msg += ` (${[status, statusText].filter(Boolean).join(' - ')})`;
    }
    return msg;
  },

  // ============== VALIDATION ==============
  valiRequired: 'Pole musí byť vyplnené',
  valiEmail: 'Email nie je platný',
  valiUrl: 'Adresa URL nie je platná',
  valiMinimum: (min) => `Minimálna hodnota je ${f(min)}`,
  valiMaximum: (max) => `Maximálna hodnota je ${f(max)}`,
  valiMinimumDateTime: (min) => `Minimálna hodnota je ${format('sk', dictionary, min, 'dateTime')}`,
  valiMaximumDateTime: (max) => `Maximálna hodnota je ${format('sk', dictionary, max, 'dateTime')}`,
  valiMinLength: (requiredLength) => `Minimálna dĺžka je ${requiredLength}`,
  valiMaxLength: (requiredLength) => `Maximálna dĺžka je ${requiredLength}`,
  valiDate: (value) => `Neplatný formát dátumu (príklad: ${today.format('D.M.YYYY')}, ${today.format('DDMMYYYY')})`,
  valiDateMonthYear: (value) => `Neplatný formát dátumu (príklad:  ${today.format('D.M.YYYY')}, ${today.format('DDMMYYYY')})`,
  valiTime: (value) => 'Neplatný formát času (príklad: 08:30:00)',
  valiYear: (value) => 'Neplatný formát roku (príklad: 2017)',
  valiInteger: (value) => 'Hodnota musí byť celé číslo',
  valiPattern: (pattern) => `Hodnota musí mať formát ${pattern}`,
  valiItem: (value) => 'Neplatná položka',
  valiPatternNoHint: 'Zadaná hodnota nie je platná.',
  valiRequiredTrue: 'Pole musí byť zaškrtnuté',

  //  ============== COMPONENTS ==============
  error: 'Chyba',
  internalError: 'Neznáma chyba aplikácie',
  errNonRecoverableSupplementaryText: 'Obnovte stránku, inak nemusí fungovať správne.',
  downloadReport: 'Uložiť report',
  close: 'Zatvoriť',
  reloadPage: 'Obnoviť',
  msgSessionExpires: (minutes) => `Prihlásenie vyprší za ${f(minutes)} min. Kliknite pre obnovenie.`,
  yes: 'Áno',
  no: 'Nie',
  ok: 'OK',
  leavePage: 'Opustiť',
  stayOnPage: 'Zostať na stránke',

  page: 'Stránka',
  prev: 'Predošlá',
  next: 'Nasledujúca'

};

function f(...args) {
  return (format as (...formatArgs: any[]) => string).call(null, 'sk', dictionary, ...args);
}
