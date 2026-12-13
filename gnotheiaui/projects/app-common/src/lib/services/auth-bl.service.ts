// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { inject, Injectable } from '@angular/core';
import { AppConfig, IAppConfig } from '@gjax/ng-core';
import { Uri } from '@gjax/uri';
import { UntilDestroy } from '@ngneat/until-destroy';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { EnvInfoServiceImpl } from './env-info.service';

@UntilDestroy()
@Injectable({ providedIn: 'root', })
export class AuthService {

  private config: IAppConfig;
  private appConfig = inject(AppConfig);
  private envInfo = inject(EnvInfoServiceImpl);

  constructor() {
    this.config = this.appConfig.get();
  }

  public init() {
    //
  }

  /**
   * The session is owned by the backend (the auth cookie is HttpOnly), so the
   * client cannot and must not treat this as client-side protection. The value
   * reflects the user info returned by the backend for the current session.
   */
  public isLoggedIn() {
    return this.envInfo.isLoggedIn;
  }

  public login() {
    const redirect = location.href.replace(`${location.origin}${this.config.uiCtxPrefix}`, '');
    sessionStorage.setItem('APP_REDIRECT_URL', redirect);
    window.location.href = Uri.resolveSvcCtx('/ui/');
  }

  public logout() {
    window.location.href = Uri.resolveSvcCtx('/logout');
  }

  /**
   * Verifies the session against the backend: loads `/environment/info`, which
   * fails when the session is not authorized. Errors are propagated so callers
   * can distinguish a missing session from an unavailable backend.
   */
  public ensureAuthenticated(): Observable<boolean> {
    if (this.envInfo.isLoggedIn) {
      return of(true);
    }
    return this.envInfo.loadBlEnvInfo().pipe(map(() => this.envInfo.isLoggedIn));
  }

}
