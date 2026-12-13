import { Injectable } from '@angular/core';
import { AppError } from '@gjax/ng-core';
import { EMPTY, NEVER, Observable } from 'rxjs';

@Injectable()
export abstract class ErrorService {

  public onError(error: Error) {
    const appError = (error instanceof AppError ? error : AppError.toAppError(error));
    return this.showDialog(appError);
  }

  public onErrorWithRethrow(error: Error): never {
    const appError = (error instanceof AppError ? error : AppError.toAppError(error));
    this.showDialog(appError);
    throw appError;
  }

  public onErrorWithNever(error: Error): Observable<never> {
    const appError = (error instanceof AppError ? error : AppError.toAppError(error));
    this.showDialog(appError);
    return NEVER;
  }

  public onErrorWithEmpty(error: Error): Observable<never> {
    const appError = (error instanceof AppError ? error : AppError.toAppError(error));
    this.showDialog(appError);
    return EMPTY;
  }

  public onFatal(error: Error) {
    const appError = (error instanceof AppError ? error : AppError.toAppError(error)).asFatal();
    return this.showDialog(appError);
  }

  protected abstract showDialog(error: AppError): { closeValue$: Observable<any> }

  protected isClosable(error: AppError) {
    return true; // || error && !error.isFatal; // we have it turned on always
  }

}
