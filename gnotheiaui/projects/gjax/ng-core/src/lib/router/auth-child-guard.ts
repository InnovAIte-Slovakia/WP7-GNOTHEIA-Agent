import { Injectable, inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateChildFn, RouterStateSnapshot } from '@angular/router';
import { EnvInfoService, LoginService } from '../services';

@Injectable({ providedIn: 'root' })
class AuthChildGuardService { // this used to be guard service in older angular version (before 15/16)
  constructor(
    private envInfo: EnvInfoService,
    private loginService: LoginService
  ) { }

  public canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean> | boolean {
    // if userInfo already resolved, allow to navigate
    if (this.envInfo.isLoggedIn) {
      return true;
    }

    // reload env info, to check if user is not logged
    return this.envInfo.preload()
      .finally(() => {
        if (this.envInfo.isLoggedIn) {
          return true;
        }
        // use setTimeout to wait a little because quard will return back on previous route
        setTimeout(() => this.loginService.redirectToLoginPage(state.url, true), 0);

        return false;
      });
  }
}

export const authCanActivateChildFn: CanActivateChildFn = (route, state) => inject(AuthChildGuardService).canActivateChild(route, state);
