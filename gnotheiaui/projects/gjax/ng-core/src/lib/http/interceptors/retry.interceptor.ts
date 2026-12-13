import { HttpClient, HttpEvent, HttpHandler, HttpHeaders, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, delay, switchMap } from 'rxjs/operators';
import { AppConfig, IAppConfig } from '../../app-config';
import { HttpError } from '../../error';

@Injectable()
export class RetryInterceptor implements HttpInterceptor {
  private config: IAppConfig;

  constructor(appConfig: AppConfig, private http: HttpClient) {
    this.config = appConfig.get<IAppConfig>();
  }
  public intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    return next.handle(req).pipe(catchError((err) => {
      if (!this.isRetryCandidate(err, req)) { throw err; }

      let { headers } = req;
      const retry = this.getRetryNum(headers);
      const { errRetryDelays } = this.config;

      if (retry > errRetryDelays.length) { throw err; }

      return of(true).pipe(
        delay(errRetryDelays[retry - 1]),
        switchMap(() => {
          const { body, url, method, responseType } = req;
          headers = headers.set('X-Retry', `${retry}/${errRetryDelays.length}`);
          return this.http.request(method, url, {
            observe: 'events', body, responseType, headers
          });
        })
      );

    }));
  }

  private isRetryCandidate(err: HttpError, req: HttpRequest<any>): boolean {
    if (req.headers.has('X-NoAutoRetry')) { // this will stay in request, params wont work for repeated request
      return false;
    }
    return err instanceof HttpError && (err.statusCode === 0 || err.statusCode >= 500);
  }

  private getRetryNum(headers: HttpHeaders): number {
    let m;
    const retryStr = headers.get('X-Retry');
    return retryStr && (m = retryStr.match(/^[0-9]+/)) ? +m[0] + 1 : 1;
  }

}
