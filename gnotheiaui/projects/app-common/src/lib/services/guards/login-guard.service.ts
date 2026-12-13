// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Injectable, inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateChildFn, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { HttpError } from '@gjax/ng-core';
import { EMPTY, Observable, of } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { AuthService } from '../auth.service';

@Injectable({ providedIn: 'root' })
class LoginGuardService { // this used to be guard service in older angular version (before 15/16)


  constructor(private authService: AuthService, private router: Router) {
  }

  canActivateChild(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
    return this.authService.ensureAuthenticated() // verifies the session against the backend
      .pipe(
        switchMap((isLogged) => {
          if (!isLogged) {
            this.authService.login();
            return of(false); // prevent navigation
          }
          return of(true);
        }),
        catchError((e) => {
          if (e instanceof HttpError && e.statusCode == 503) {
            return of(this.router.parseUrl('/public/env-load-error?status=503'));
          }
          this.authService.login();
          return EMPTY;
        })
      );
  }
}

export const loginCanActivateChildFn: CanActivateChildFn = (route, state) => inject(LoginGuardService).canActivateChild(route, state);
