// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Inject, Injectable, InjectionToken, Optional } from '@angular/core';
import { catchError } from 'rxjs/operators';
import { AppConfig } from '../../app-config';
import { HttpError } from '../../error';

export type IsWarningFn = (e: HttpError) => boolean;
export const GJAX_IS_WARNING_FN = new InjectionToken<IsWarningFn>('gjax-is-warning-fn');

@Injectable()
export class WrapErrorInterceptor implements HttpInterceptor {

  constructor(private config: AppConfig, @Inject(GJAX_IS_WARNING_FN) @Optional() isWarningFn: IsWarningFn) {
    if (isWarningFn) {
      this.isWarning = isWarningFn;
    }
  }

  private isWarning: IsWarningFn = (err) => {
    return (err.statusCode === 400 && this.config.get().wrapHttp400AsWarning) || err.resBody?.hints?.isUser;
  };

  public intercept(req: HttpRequest<any>, next: HttpHandler): any {
    return next.handle(req).pipe(catchError(async (err) => {
      const { method, url, body, headers } = req;

      if (req.responseType === 'blob') {
        try {
          err.error = (await err.error.text());
        } catch (blobError) {
          console.error('Could not parse error from blob.', blobError);
        }
      }

      let wrappedErr = new HttpError(err, method, url, body, headers);
      if (this.isWarning(wrappedErr)) {
        wrappedErr = wrappedErr.asWarning() as HttpError;
      }
      throw wrappedErr;
    }));
  }
}
