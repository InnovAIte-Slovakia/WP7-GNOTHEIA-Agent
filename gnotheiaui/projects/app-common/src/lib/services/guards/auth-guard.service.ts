// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Injectable, inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { AuthService } from '../auth.service';

@Injectable({ providedIn: 'root' })
class AuthGuardService { // this used to be guard service in older angular version (before 15/16)

  constructor(private authService: AuthService, private router: Router) {
  }
  canActivate(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
    return this.authService.ensureAuthenticated() // verifies the session against the backend
      .pipe(
        map((isLogged) => {
          const lastPage = sessionStorage.getItem('APP_REDIRECT_URL') ?? '/';
          const redirect = lastPage === '/public/logout' ? '/' : lastPage;
          sessionStorage.removeItem('APP_REDIRECT_URL');
          return this.router.parseUrl(isLogged ? redirect : '/public/login-error');
        }),
        catchError(() => of(this.router.parseUrl('/public/login-error')))
      );
  }
}

export const authCanActivateFn: CanActivateFn = (route, state) => inject(AuthGuardService).canActivate(route, state);
