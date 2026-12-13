import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Uri } from '@gjax/uri';
import { Observable } from 'rxjs';
import { AppConfig, IAppConfig } from '../../app-config';

@Injectable()
export class ResolveCtxInterceptor implements HttpInterceptor {
  private config: IAppConfig;

  constructor(appConfig: AppConfig) {
    this.config = appConfig.get<IAppConfig>();
  }
  public intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let url = req.url;

    const { svcCtxPrefix, uiCtxPrefix } = this.config;
    if (/^\//.test(url) && !url.startsWith(svcCtxPrefix) && !url.startsWith(uiCtxPrefix)) {
      url = Uri.resolveSvcCtx(url);
    }

    return next.handle(req.clone({ url }));
  }

}
