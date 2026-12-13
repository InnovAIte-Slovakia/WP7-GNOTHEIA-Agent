import { HttpContextToken, HttpErrorResponse, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError } from 'rxjs/operators';

import { NEVER, throwError } from 'rxjs';
import { InternalError } from '../../error';
import { LoginService } from '../../services/login.service';

export const NO_401_HANDLING = new HttpContextToken(() => false);

@Injectable()
export class Handle401Interceptor implements HttpInterceptor {

  constructor(private loginService: LoginService) { }

  public intercept(req: HttpRequest<any>, next: HttpHandler): any {
    return next.handle(req).pipe(catchError((err) => {
      if (!(err instanceof HttpErrorResponse) || err.status !== 401 || req.context.get(NO_401_HANDLING)) {
        throw err;
      }

      const xhrRedirect = err.headers.get('xhr-redirect');
      if (xhrRedirect) {
        const location = err.headers.get('location');
        if (!location) {
          return throwError(new InternalError('Location header is missing in 401 response with special flag for redirect'));
        }

        window.location.href = location;
        return NEVER;
      }

      if (this.loginService.isLoginPage) {
        throw err;
      }

      this.loginService.redirectToLoginPage(true);
      return NEVER;
    }));
  }
}
