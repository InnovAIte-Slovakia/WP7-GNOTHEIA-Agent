// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4.1-flash
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Inject, Injectable, InjectionToken, Optional } from '@angular/core';
import dayjs from 'dayjs';
import { Observable } from 'rxjs';
import { v1 as uuid } from 'uuid';
import { transactionUtil } from '../../transaction';

export const GJAX_X_HEADERS_URL_BLACKLIST = new InjectionToken<RegExp[]>('GJAX_X_HEADERS_URL_BLACKLIST', {
  providedIn: 'root',
  factory: () => [
    /openid-configuration$/,
    /\/protocol\/openid-connect\//,
  ],
});

@Injectable()
export class XHeadersInterceptor implements HttpInterceptor {

  constructor(@Optional() @Inject(GJAX_X_HEADERS_URL_BLACKLIST) private urlBlacklist?: RegExp[]) { }

  public intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (this.urlBlacklist?.some((pattern) => pattern.test(req.url))) { // CORS error with angular-auth-oidc-client
      return next.handle(req.clone());
    }
    const setHeaders = {
      'X-CorrelationId': transactionUtil.pageTid,
      'X-Requested-With': 'XMLHttpRequest',
      'X-ClientTime': dayjs().format()
    };
    if (!req.headers.has('X-ClientCallId')) {
      // if there is one, do not append (this may be retry)
      setHeaders['X-ClientCallId'] = uuid();
    }
    return next.handle(req.clone({ setHeaders }));
  }

}
