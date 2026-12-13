import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { TranslateService } from '@gjax/ng-translate';
import { Observable } from 'rxjs';

@Injectable()
export class LanguageHeaderInterceptor implements HttpInterceptor {

  private i18n = inject(TranslateService);

  public intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req.clone({
      setHeaders: {
        'X-Language': this.i18n.lang
      }
    }));
  }

}
