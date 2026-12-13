import { Observable, throwError } from 'rxjs';

export function tryCatch<T extends Observable<any>>(cb: () => Observable<T>): Observable<T> {
  try {
    return cb();
  } catch (e) {
    return throwError(e);
  }
}


export function tryCatchPromise<T extends Promise<any>>(cb: () => Promise<T>): Promise<T> {
  try {
    return cb();
  } catch (e) {
    return Promise.reject(e);
  }
}
