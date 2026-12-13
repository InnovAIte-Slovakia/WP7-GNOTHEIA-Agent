// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { InjectionToken } from '@angular/core';
import Bowser from 'bowser';
import { isObject, isString, merge, pick } from 'lodash-es';
import { AppConfig, IAppConfig } from '../../app-config';
import { ExtraModuleInjector } from '../../extra-module-injector';
import { transactionUtil } from '../../transaction';

const uaParser = Bowser.getParser(typeof window === 'undefined' ? '' : window.navigator.userAgent);
interface IAppErrorOpts {
  cause?: Error;
  isUser?: boolean;
  isFatal?: boolean;
  isMessageCode?: boolean;
  messageCodeParams?: any[];
}


export const ERR_ADDITIONAL_APP_INFO_FN = new InjectionToken<(e: AppError) => string[]>('ERR_ADDITIONAL_APP_INFO_FN');

let ID = 0;

// not inheriting from Error due to this
// https://github.com/Microsoft/TypeScript-wiki/blob/master/Breaking-Changes.md#extending-built-ins-like-error-array-and-map-may-no-longer-work
// We are supporting IE9, so setPrototypeOf is not enough
export class AppError {

  private config: IAppConfig;

  public get cause(): AppError { return this._cause; }
  public get isUser(): boolean { return !this.config || !this.config.production || this._isUser || false; }
  public get isFatal(): boolean { return this._isFatal || false; }
  public get isMessageCode(): boolean { return this._isMessageCode || false; }
  public get isHiddenMessage(): boolean { return this._isHiddenMessage || false; }
  public get isWarning(): boolean { return this._isWarning || false; }
  public get messageCodeParams(): any[] { return this._messageCodeParams || []; }
  public get wasShown(): boolean { return this._wasShown || false; }

  public get errorStack(): AppError[] {
    return [this as AppError].concat(this.cause ? this.cause.errorStack : []);
  }

  public id = ++ID;

  public get userErrorStack(): AppError[] {
    return this.errorStack.filter((e) => !e.isHiddenMessage);
  }

  protected getDetailInternal(forDownload: boolean): string {
    return `ERROR: ${this.message}`;
  }

  protected getDetail(forDownload?: boolean): string {// for download is another concept, not used together with files in additional ctx
    const { detailFiles, detailTexts } = this._additionalDetails.reduce((o, item) => {
      if (item.fileName) {
        if (forDownload) {
          o.detailTexts.push(`======== ${item.fileName}: =======\n${item.detail}`);
        } else {
          o.detailFiles.push(this.toFileName(item, true));
        }
      } else {
        o.detailTexts.push(item.detail);
      }
      return o;
    }, { detailFiles: [], detailTexts: [] });


    return [
      this.getDetailInternal(forDownload),
      ...detailTexts,
      ...detailFiles.length ? ['Additional report files:', ...detailFiles] : []
    ].join('\n');
  }

  private getStackDetail(forDownload?: boolean): string[] {
    return this.errorStack
      .map((e) => e.getDetail(forDownload));
  }

  private get stacks(): string[] {
    return this.errorStack
      .map((e) => e.stack)
      .filter((s) => !!s);
  }

  constructor(message: string, {
    cause: _cause,
    isUser: _isUser,
    isFatal: _isFatal,
    isMessageCode: _isMessageCode,
    messageCodeParams: _messageCodeParams
  }: IAppErrorOpts = {}) {
    if (_cause && !(_cause instanceof AppError)) {
      _cause = AppError.toAppError(_cause);
    }
    const stack = (new Error()).stack;
    Object.assign(this, { message, stack, _cause, _isUser, _isFatal, _isMessageCode, _messageCodeParams });

    try {
      this.config = ExtraModuleInjector.get<AppConfig>(AppConfig).get();
    } catch (e) { /* */ }
  }

  public message = '';
  public stack = '';
  public name = 'AppError';
  public clientTime = new Date();

  protected _cause: AppError;
  protected _isUser: boolean;
  protected _isFatal: boolean;
  protected _isMessageCode: boolean;
  protected _messageCodeParams: any[];
  protected _isHiddenMessage: boolean;
  protected _isWarning: boolean;
  protected _isImmutable: boolean;
  protected _wasShown: boolean;
  protected _additionalDetails: Array<{ detail: string, fileName?: string, extension?: string }> = [];


  protected SEP1 = '====================';
  protected SEP2 = '--------------------';

  private logged = false;

  public static toAppError(error: Error | string): AppError {
    if (error instanceof AppError) { return error; }
    if (isString(error)) { error = new Error(error); }
    return new ErrorWrapper(error);
  }

  public asFatal(): AppError {
    if (this._isFatal) { return this; }
    this.checkImmutable();
    this._isFatal = true;
    return this;
  }

  public asHidden(): AppError {
    if (this._isHiddenMessage) { return this; }
    this.checkImmutable();
    this._isHiddenMessage = true;
    return this;
  }

  public asWarning(): AppError {
    if (this._isWarning) { return this; }
    this.checkImmutable();
    this._isWarning = true;
    return this;
  }

  public asImmutable(): AppError {
    if (this._isImmutable) { return this; }
    if (!this._isImmutable) {
      this._isImmutable = true;
    }
    return this;
  }

  public set wasShown(wasShown: boolean) {
    if (this._wasShown === wasShown) { return; }
    this.checkImmutable();
    this._wasShown = wasShown;
  }

  public serialize(buildInfo: string, forDownload?: boolean,): string {
    // we do not have env info injected (also because of cyclic dep)
    // so build info must be provided from consumer

    return [
      `\n${this.SEP1} APP INFO: ${this.SEP1} `,
      this.getAppInfo(buildInfo),
      `\n${this.SEP1} ERROR: ${this.SEP1} `,
      this.getStackDetail(forDownload).join(`\n\n${this.SEP2} CAUSED BY: ${this.SEP2} \n`),
      // forDownload ? '' : '!!!! For more info, download report !!!!',
      `\n${this.SEP1} STACK: ${this.SEP1} `,
      this.stacks.join(`\n\n${this.SEP2} CAUSED BY: ${this.SEP2} \n`)
    ].join('\n');
  }

  public logToConsole(buildInfo: string, additionalMessage?: string, force?: boolean) {
    if (this.logged && !force) { return; }
    console.error(additionalMessage, '\n', this.serialize(buildInfo));
    !this._isImmutable && (this.logged = true); // we cannot change internal property, if marked as immutable
  }

  public toJSON() {
    return pick(this, this.getJsonSerializableProps());
  }

  // AppError does not extend Error on purpose (see comment above), so without an explicit
  // toString any external code doing `new Error(appError)` or string interpolation would
  // turn the error into the useless "[object Object]" and destroy the real cause.
  public toString(): string {
    return this.message || this.name;
  }

  public addAdditionalDetail(detail: string)
  public addAdditionalDetail(fileName: string, extension: string, detail: string)
  public addAdditionalDetail(fileNameOrDetail: string, extension?: string, detail?: string) {
    this._additionalDetails.push(extension ? { fileName: fileNameOrDetail, extension, detail } : { detail: fileNameOrDetail });
  }

  protected getAdditionalDetilAsFiles() {
    return this._additionalDetails.reduce((o, { fileName, extension, detail }) => {
      fileName && (o[this.toFileName({ fileName, extension }, false)] = detail);
      return o;
    }, {});
  }

  public getStackAdditionalDetilAsFiles() {
    return merge({}, ...this.errorStack.map((e) => e.getAdditionalDetilAsFiles()));
  }

  private toFileName({ fileName, extension }: any, tab) {
    return `${tab ? '\t' : ''}err${this.id}_${fileName}.${extension || 'txt'}`;
  }

  protected getJsonSerializableProps() {
    return [
      'message', 'stack', 'name', 'cause', 'isUser', 'isFatal', 'isMessageCode', 'isHiddenMessage', 'isWarning'
    ];
  }

  private checkImmutable() {
    if (this._isImmutable) { throw new Error('this error was marked as immutable'); }
  }

  private getAppInfo(buildInfo = 'N/A'): string {
    const ua = uaParser.getResult();
    const device = [ua.platform.vendor, ua.platform.model, ua.platform.type].filter((s) => !!s).join(' ');

    let additionalInfo = [];
    try {
      additionalInfo = ExtraModuleInjector.get<(e: AppError) => string[]>(ERR_ADDITIONAL_APP_INFO_FN, (e: AppError) => [])(this);
    } catch (err) { /**/ }

    return [
      `URL: ${window.location} `,
      `VERSION: ${buildInfo} `,
      `UA: ${ua.browser.name} ${ua.browser.version}; ${ua.os.name} ${ua.os.version}; ${device} `,
      `CLIENT_TIME: ${this.clientTime.toISOString()} `,
      `PAGE_TID: ${transactionUtil.pageTid} `,
      ...additionalInfo
    ].join('\n');
  }

}

export class ErrorWrapper extends AppError {
  // to serialize only serializable props from standard errors
  constructor(err: Error) {
    let message = ErrorWrapper.describeMessage(err);
    if (/^Uncaught \(in promise\):/.test(message)) {
      // AR: this kind of error (returned e.g. from Router) have stack in both message and stack
      // remove it from message so it is not displayed in dialog message stack
      // UPDATE: in router, we  can better solve this by (undocumented feature) router.errorHandler:
      //    this.router.errorHandler = (err) => this.errSvc.onError(new InternalError('Unexpected error while navigation', err));
      message = message.split('\n')[0];
    }

    super(message);
    this.stack = (err as Error)?.stack;
    this.name = (err as Error)?.name || 'AppError';
  }

  private static describeMessage(err: unknown): string {
    if (err instanceof Error) {
      return err.message;
    }
    if (isString(err)) {
      return err;
    }
    if (isObject(err)) {
      try {
        return JSON.stringify(err);
      } catch {
        return String(err);
      }
    }
    return String(err);
  }
}
