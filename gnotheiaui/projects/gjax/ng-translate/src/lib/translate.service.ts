import { EventEmitter, Inject, Injectable, InjectionToken } from '@angular/core';

import { flatMap, has } from 'lodash-es';
import { format } from './util';

type KnownLangs = 'en' | 'sk' | 'cs';
type Dictionaries = { [K in KnownLangs]?: { [key: string]: any }; };

function flattenKeys(object, initialPathPrefix = '') {
  if (!object || typeof object !== 'object') {
    return [{ [initialPathPrefix]: object }];
  }

  const prefix = initialPathPrefix ? (Array.isArray(object) ? initialPathPrefix : `${initialPathPrefix}.`) : '';

  return flatMap(Object.keys(object), (key) =>
    flattenKeys(
      object[key],
      Array.isArray(object) ? `${prefix}[${key}]` : `${prefix}${key}`,
    ))
    .reduce((acc, path) => ({ ...acc, ...path }), {});
}

export interface INgTranslateConfig {
  override?: boolean;
  dictionaries: Dictionaries;
}

export interface INgTranslateConfig {
  override?: boolean;
  dictionaries: Dictionaries;
  /** if at least one config will have this set to true, comma separator is allowed */
  allowCommaSeparator?: boolean;
}

export const NG_TRANSLATE_DICTIONARY = new InjectionToken<INgTranslateConfig>('ng-translate-dictionary');

@Injectable()
export class TranslateService {

  public langChanged = new EventEmitter();

  public get lang(): string {
    return this._currentLang;
  }

  public set lang(lang: string) {
    const prevLang = this._currentLang;
    this._currentLang = lang;
    localStorage && localStorage.setItem('locale', lang);
    prevLang !== lang && this.langChanged.emit(lang);
  }

  public get dictionary() {
    return this._dictionaries[this._currentLang];
  }

  private _currentLang = 'en'; // default lang
  private _dictionaries = {};
  private _allowCommaSeparator: boolean;

  constructor(@Inject(NG_TRANSLATE_DICTIONARY) translateConfigs: INgTranslateConfig[]) {
    translateConfigs.forEach(({ dictionaries, override }) => this.addDictionaries(dictionaries, override));
    this._allowCommaSeparator = translateConfigs.some(({ allowCommaSeparator }) => allowCommaSeparator);
  }

  private addDictionaries(dictionaries: Dictionaries, override: boolean) {
    Object.entries(dictionaries).forEach(([lang, dictionary]) => {
      dictionary = flattenKeys(dictionary);
      if (!(lang in this._dictionaries)) { this._dictionaries[lang] = {}; }
      override || this.checkDuplicates(lang, dictionary);
      this._dictionaries[lang] = { ...this._dictionaries[lang], ...dictionary };
    });
  }

  private normalize(key: string) {
    return this._allowCommaSeparator ? key.replace(/,/g, '.') : key;
  }

  public translate(key: string, ...args): string {
    let message = this.dictionary && this.dictionary[this.normalize(key)];
    if (message == null) { return key; }

    if (typeof message === 'function') {
      message = message(...args);
    }

    return message as string;
  }

  public format(value, type?: string, ...formatterArgs) {
    return format(this.lang, this.dictionary, value, type, ...formatterArgs);
  }

  public hasKey(key: string) {
    return has(this.dictionary, this.normalize(key));
  }

  public getNotExecutedValue(key: string) {
    return this.dictionary ? this.dictionary[this.normalize(key)] : null;
  }

  private checkDuplicates(lang, dictionary) {
    const currentDict = this._dictionaries[lang];
    Object.keys(dictionary).forEach((key) => {
      if (key in currentDict && (dictionary[key] !== currentDict[key])) {
        throw new Error(`Duplicate localization key '${key}' for language '${lang}' (old value: '${currentDict[key]}'; new value: '${dictionary[key]}')`);
      }
    });
  }
}
