
import { uri } from '@gjax/uri';
import { isArray, isBoolean, isNumber } from 'lodash-es';

export const rql = (strings: TemplateStringsArray, ...args: any[]) =>
  strings
    .reduce((ret, str, i) => {
      const val = args[i - 1];
      const safeVal = isArray(val) ? val.map((v) => uri.encodeRqlValue(toStr(v))).join(',') : uri.encodeRqlValue(toStr(val));
      return `${ret}${safeVal}${str}`;
    })
    .replace(/^\s+|\s+$/gm, '') // if defined as multiline, removes leading/trailing whitespaces (formatting)
    .replace(/\s*\r?\n\s*/g, ''); // also remove line breaks then

function toStr(val) {
  return isNumber(val) || isBoolean(val) ? `${val}` : val;
}
