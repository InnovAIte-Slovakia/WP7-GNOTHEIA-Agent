import { HttpContextToken, HttpErrorResponse, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError } from 'rxjs/operators';

import { InternalError } from '@gjax/ng-core';
import { NEVER, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const NO_401_HANDLING = new HttpContextToken(() => false);

@Injectable()
export class Handle401Interceptor implements HttpInterceptor {

  constructor(private authService: AuthService) { }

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
      }

      this.authService.login();
      return NEVER;
    }));
  }
}
