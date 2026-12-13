// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { InternalError } from '../../error';

@Injectable()
export class JsonInterceptor implements HttpInterceptor {

  public intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    // we will parse it ourself, so better error handling can be performed
    const parseAsJson = req.responseType === 'json';
    parseAsJson && (req = req.clone({ responseType: 'text' }));

    return next.handle(req).pipe<HttpEvent<any>>(map((evt) => {
      if (evt instanceof HttpResponse && parseAsJson) {
        try {
          const body = evt.body && JSON.parse(evt.body) || null;
          return evt.clone({ body });
        } catch (e) {
          throw new InternalError('Response body could not be parsed as JSON', e instanceof Error ? e : new Error(String(e)));
        }
      }
      return evt;
    }));
  }

}
