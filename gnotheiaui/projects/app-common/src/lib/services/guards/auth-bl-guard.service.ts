// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Injectable, inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
class AuthBlGuardService {

  constructor(private router: Router) {
  }

  canActivate(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
    return of(sessionStorage.getItem('APP_REDIRECT_URL')).pipe(
      map((lastPage) => {
        if (!lastPage) {
          return true;
        }
        sessionStorage.removeItem('APP_REDIRECT_URL');
        return this.router.parseUrl(lastPage);
      }),
      catchError(() => of(this.router.parseUrl('/public/login-error')))
    );
  }
}

export const authBlCanActivateFn: CanActivateFn = (route, state) => inject(AuthBlGuardService).canActivate(route, state);
