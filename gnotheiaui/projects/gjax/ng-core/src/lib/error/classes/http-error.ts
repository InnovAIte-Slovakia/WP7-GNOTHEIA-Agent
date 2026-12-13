// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4.1-flash
import { HttpErrorResponse, HttpHeaders, HttpResponseBase } from '@angular/common/http';
import { InjectionToken } from '@angular/core';
import { isObject, isPlainObject } from 'lodash-es';
import { ExtraModuleInjector } from '../../extra-module-injector';
import { AppError } from './app-error';

export type HeadersToObjFn = (headers: HttpHeaders, isResponse: boolean) => { [key: string]: string };
export const HTTP_ERR_HEADERS_TO_OBJ_FN = new InjectionToken<HeadersToObjFn>('HTTP_ERR_HEADERS_TO_OBJ_FN');

export class HttpError extends AppError {

  public static VALIDATION_FAILED = 'VALIDATION_FAILED';

  public get resBody() {
    return isPlainObject(this._resBody) ? this._resBody : {};
  }

  public statusCode: number;

  private url: any;
  private reqBodyStr: string;
  private resBodyStr: string;
  private status: string;
  private method: string;
  public requestHeaders: {
    ccid: string;
    [key: string]: string;
  };
  public responseHeaders: {
    tid: string;
    age: string;
    [key: string]: string;
  };
  public customReportProps: { // can be assigned to error in custom error chain
    [key: string]: string;
  } = {};
  private _resBody: any;

  protected override getDetailInternal(forDownload?: boolean): string { // for download is another concept, not used together with files in additional ctx
    const res = [
      `HTTP ERROR: ${this.message}`,
      `URL: ${this.method.toUpperCase()} ${this.url}`,
      `STATUS: ${this.status}`,
      ...Object.entries(this.customReportProps).map(([key, val]) => `${key.toLocaleUpperCase()}: ${val}`),
      ...Object.entries(this.requestHeaders).map(([key, val]) => `${key.toLocaleUpperCase()}: ${val}`),
      ...Object.entries(this.responseHeaders).map(([key, val]) => `${key.toLocaleUpperCase()}: ${val}`),
    ];
    if (forDownload) {
      res.push(
        `\n${this.SEP2} REQUEST BODY: ${this.SEP2}\n${this.reqBodyStr}`,
        `\n${this.SEP2} RESPONSE BODY: ${this.SEP2}\n${this.resBodyStr}`
      );
    }
    return res.join('\n');
  }

  // Keeps the useful HTTP context when something outside this codebase stringifies the error
  // (e.g. `new Error(err)` in a third-party library), instead of collapsing it to "[object Object]".
  public override toString(): string {
    return [
      `HTTP ERROR: ${this.message}`,
      `URL: ${(this.method || '').toUpperCase()} ${this.url}`,
      `STATUS: ${this.status}`
    ].join('\n');
  }

  private headersToObjFn: HeadersToObjFn = ExtraModuleInjector.get(HTTP_ERR_HEADERS_TO_OBJ_FN, null);

  constructor(resOrError: HttpErrorResponse | AppError, method: string, url: string, reqBody: any, headers?: HttpHeaders) {
    let status = 0;
    let statusText = '';
    let resBody;
    let cause: Error;
    let response: HttpResponseBase;

    if (resOrError instanceof Error || resOrError instanceof AppError) { // due to IE, AppError is not instanceof Error
      cause = resOrError;
    } else {
      response = resOrError;
      status = resOrError.status || 0;
      statusText = resOrError.statusText;
      try { resBody = JSON.parse(resOrError.error); } catch (err) { /* no message parsed */ }
    }

    let isUser = !!resBody?.message;
    let message = isUser ? resBody.message : (status ? `HttpError - ${status}` : 'HttpError');
    let isMessageCode = !isUser;
    if (!isUser && status == 503) {
      isUser = true;
      message = 'msg503';
      isMessageCode = true;
    }
    super(message, { isUser, cause, isMessageCode, messageCodeParams: [status, statusText] });

    const requestHeaders = Object.assign(this.headersToObjFn ? this.headersToObjFn(headers, false) : {}, {
      ccid: this.getRequestHeader(headers, 'X-ClientCallId')
    });
    const responseHeaders = Object.assign(this.headersToObjFn ? this.headersToObjFn(response?.headers || new HttpHeaders(), true) : {}, {
      tid: this.getResponseHeader(response, 'X-TransactionId'),
      age: this.getResponseHeader(response, 'age')
    });

    Object.assign(this, {
      name: 'HttpError',
      method,
      status: `${status}`, // AR stale dostavam OK, trak radsej nezobrazuje (asi angular bug)
      // status: `${status} ${statusText || ''} `,
      statusCode: status,
      url,
      _resBody: resBody,
      requestHeaders,
      response,
      responseHeaders,
      resBodyStr: resBody && JSON.stringify(resBody, null, '  ')
        || (resOrError && (resOrError as HttpErrorResponse).error)?.toString()
        || '',
      reqBodyStr: reqBody && JSON.stringify(reqBody, null, '  ') || '',
    });

    this.addAdditionalDetail('http_error_req', reqBody && isObject(reqBody) ? 'json' : 'txt', this.reqBodyStr);
    this.addAdditionalDetail('http_error_res', resBody && isObject(resBody) ? 'json' : 'txt', this.resBodyStr);
  }

  protected override getJsonSerializableProps() {
    return super.getJsonSerializableProps().concat([
      'statusCode', 'url', 'reqBodyStr', 'resBodyStr', 'status', 'method'
    ]);
  }

  private getRequestHeader(headers: HttpHeaders, name: string): string {
    return headers && headers.get(name) || '';
  }
  private getResponseHeader(response: HttpResponseBase, name: string): string {
    return response && response.headers && response.headers.get(name) || '';
  }

}
