// Modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash: package import rewrites for ng22 hop 4 (ag-grid 36 rename, openng toastr, gjax tree fork,
// canonical ngx-bootstrap import)
import { Inject, Injectable, OnDestroy, Optional } from '@angular/core';
import { AppError, ExtraModuleInjector, setImmutable, tryCatch, tryCatchPromise } from '@gjax/ng-core';
import { TranslateService } from '@gjax/ng-translate';
import { UntilDestroy } from '@ngneat/until-destroy';
import { ComponentStore } from '@ngrx/component-store';
import { ToastrService } from '@openng/ngx-toastr';
import { Observable, from } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { ModalComponent } from '../components/modal/modal.component';
import { ErrorService } from '../services/error.service';
import { WndService } from '../services/wnd.service';

let ID = 0;

/** Common base class for PageStore & RestStore */
@UntilDestroy()
@Injectable()
export abstract class ExtendedComponentStore<T extends object> extends ComponentStore<T> implements OnDestroy {

  protected wnd = ExtraModuleInjector.get<WndService>(WndService);
  protected errSvc = ExtraModuleInjector.get<ErrorService>(ErrorService);
  protected i18n = ExtraModuleInjector.get<TranslateService>(TranslateService);
  protected toastr = ExtraModuleInjector.get<ToastrService>(ToastrService);

  public id = `id${++ID}`;

  // inject foo, otherwise I have problem with having OnDestroy (-> must decorate with Injectable, and it needs this)
  constructor(@Inject('foo') @Optional() defaultState: T) {
    super(defaultState);
  }

  protected subStores: ComponentStore<any>[] = [];
  public override ngOnDestroy(): void {
    super.ngOnDestroy();
    this.subStores.forEach((s) => s.ngOnDestroy());
  }

  protected effectWithErrorHandling<S>(callback: (param: S) => Observable<any>, fatal?: boolean) {
    return this.effect((param$: Observable<S>) => param$.pipe(
      switchMap((param) => tryCatch(() => callback(param))
        .pipe(
          catchError((e: Error) => this.onErrorWithEmpty(e, fatal))
        )
      )
    ));
  }

  protected asyncEffect<S>(callback: (param: S) => Promise<any>) {
    return this.effect((param$: Observable<S>) => param$.pipe(
      switchMap((param) => from(tryCatchPromise(() => callback(param)))
        .pipe(catchError((e: Error) => this.onErrorWithEmpty(e)))
      )
    ));
  }

  /**
 * sets new state with updated prop (uses setImmutable internally)
 * @param path property path (dot separated)
 * @param value value to set
 */
  public setStateProp(path, value) {
    this.setState(setImmutable(this.get(), path, value));
  }

  public onErrorWithEmpty(e: Error, fatal?: boolean) {
    let err = AppError.toAppError(e);
    if (fatal) {
      err = err.asFatal();
    }
    err = this.parseErrorMessage(err); // AR: toto je povodny kod, ktory tu bol pred tym ako som sem dat err handling z daup
    const modalComponent: ModalComponent = (this as any).modalComponent;
    if (modalComponent) {
      const params = this.wnd.getParamsByInstance(modalComponent);
      if (params) {
        err.addAdditionalDetail('modal_page_args', 'json', JSON.stringify(params.pageArguments));
      }
    }
    err.addAdditionalDetail('page_store_state', 'json', JSON.stringify(this.get()));
    return this.errSvc.onErrorWithEmpty(err);
  }

  private parseErrorMessage(error) {
    let errorData;
    try {
      errorData = error.response && error.response.error && JSON.parse(error.response.error);
    } catch (e) { /** */ }
    if (!errorData ||
      // errorData.error !== 'ValidationExceptions.MODEL_VALIDATION_ERROR' ||
      !errorData.hints) {
      return error;
    }

    if (errorData.hints && errorData.hints.reasons) {
      error.message = errorData.hints.reasons.map((m) => m && m.message ? m.message : JSON.stringify(m)).join('\n');
      return error;
    }

    if (errorData.allMessages) {
      error.message = errorData.allMessages.map((m) => m && m.message ? m.message : JSON.stringify(m)).join('\n');
      return error;
    }

    error.message = errorData.message;
    return error;
  }




}
