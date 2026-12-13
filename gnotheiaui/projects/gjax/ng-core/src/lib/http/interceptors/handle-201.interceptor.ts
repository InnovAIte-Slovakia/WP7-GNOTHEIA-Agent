import { HttpClient, HttpContextToken, HttpHandler, HttpHeaders, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { of, throwError } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { InternalError } from '../../error';

export const NO_201_REDIRECT = new HttpContextToken(() => false);
export const HANDLE_201_REDIRECT_HEADERS = new HttpContextToken<HttpHeaders | { [header: string]: string | string[]; }>(() => null);

@Injectable()
export class Handle201Interceptor implements HttpInterceptor {

  constructor(private http: HttpClient) { }

  public intercept(req: HttpRequest<any>, next: HttpHandler): any {
    return next.handle(req).pipe(switchMap((res) => {
      if (!(res instanceof HttpResponse) || res.status !== 201 || req.context.get(NO_201_REDIRECT)) {
        return of(res);
      }

      const location = res.headers.get('location');
      if (!location) {
        return throwError(() => new InternalError('Location header is missing in 201 response'));
      }
      const headers = req.context.get(HANDLE_201_REDIRECT_HEADERS);
      return this.http.get(location, { observe: 'events', headers, context: req.context });

    }));
  }
}
