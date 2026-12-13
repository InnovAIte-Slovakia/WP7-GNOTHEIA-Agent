import { HttpClient, HttpEvent, HttpHandler, HttpHeaders, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, delay, switchMap } from 'rxjs/operators';
import { AppConfig, IAppConfig } from '../../app-config';
import { HttpError } from '../../error';

@Injectable()
export class RetryCcidInterceptor implements HttpInterceptor {
  private config: IAppConfig;

  constructor(appConfig: AppConfig, private http: HttpClient) {
    this.config = appConfig.get<IAppConfig>();
  }
  public intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    return next.handle(req).pipe(catchError((err) => {
      if (!this.isCcidRetryCandidate(err)) { throw err; }

      let { headers } = req;
      const retry = this.getRetryNum(headers);
      const { ccidRetryDelays } = this.config;

      if (retry > ccidRetryDelays.length) { throw err; }

      return of(true).pipe(
        delay(ccidRetryDelays[retry - 1]),
        switchMap(() => {
          const { body, url, method, responseType } = req;
          headers = headers
            .set('X-CcidRetry', `${retry}/${ccidRetryDelays.length}`)
            .delete('X-ClientCallId'); // new will be assigned
          return this.http.request(method, url, {
            observe: 'events', body, responseType, headers
          });
        })
      );

    }));
  }

  private isCcidRetryCandidate(err: HttpError): boolean {
    if (!(err instanceof HttpError) || (err.statusCode !== 0 && err.statusCode < 500)) {
      return false;
    }
    return +err.responseHeaders.age > 0;
  }

  private getRetryNum(headers: HttpHeaders): number {
    let m;
    const retryStr = headers.get('X-CcidRetry');
    return retryStr && (m = retryStr.match(/^[0-9]+/)) ? +m[0] + 1 : 1;
  }

}
