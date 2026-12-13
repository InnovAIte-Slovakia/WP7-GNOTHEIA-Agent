import { HttpEvent, HttpHandler, HttpHeaders, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Inject, Injectable, InjectionToken } from '@angular/core';
import { GuiBlockingService } from '@gjax/ng-core';
import { Observable, of } from 'rxjs';
import { delay, map, tap } from 'rxjs/operators';

export type IMockRespose = { body: any, header?: HttpHeaders };
export type IMockConfig = Array<{ url: string; data: IMockRespose | any }>;
export const APP_MOCK_CONFIG = new InjectionToken<IMockConfig>('app-mock-config');


@Injectable()
export class MockInterceptor implements HttpInterceptor {

  constructor(private guiBlocking: GuiBlockingService, @Inject(APP_MOCK_CONFIG) private mockConfig: IMockConfig) { }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    for (const element of this.mockConfig) {
      if (request.url.indexOf(element.url) > -1) {
        const blockObj = this.guiBlocking.getBlockEvent(request);
        this.guiBlocking.block(blockObj);
        const d = typeof element.data === 'function' ? element.data(request) : element.data;
        return of(d)
          .pipe(
            map((data) => new HttpResponse({ status: 200, body: data.body, headers: data.header })),
            delay(300),
            tap(() => this.guiBlocking.unblock(blockObj))
          );
      }
    }
    return next.handle(request);
  }
}
