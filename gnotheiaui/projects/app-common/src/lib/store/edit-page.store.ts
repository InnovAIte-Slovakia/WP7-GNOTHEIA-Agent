import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { FormatterService } from '@gdf/ng-base/services/formatter.service';
import { ModalService } from '@gdf/ng-base/services/modal.service';
import { IPageState } from '@gdf/ng-base/store/interfaces';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { TranslateService } from '@gjax/ng-translate';
import { untilDestroyed } from '@ngneat/until-destroy';

export interface IEditPageState<RouteParams = any, QueryParams = any, RouteData = any, Form = any> extends IPageState<RouteParams, QueryParams, RouteData> {
  isCreate: boolean,
  form?: Form,
  formOrig?: Form,
  dirty: boolean
}

export abstract class EditPageStore<T extends IEditPageState> extends PageStore<T> {
  protected http = inject(HttpClient);
  protected modal = inject(ModalService);
  protected formatters = inject(FormatterService);
  public override i18n = inject(TranslateService);

  public updateForm = this.formUpdater('form');

  abstract get backRoute(): any[];

  constructor(getDefaultState?: (superDefaultState: IEditPageState) => T) {
    super((pageDefaultState) => (getDefaultState || ((s) => <T>s))({ ...pageDefaultState, isCreate: false, dirty: false }));

    this.select(({ form }) => form)
      .pipe(untilDestroyed(this))
      .subscribe(() => this.patchState({ dirty: !!this.diff(this.get().form, this.get().formOrig) } as Partial<T>));
  }

  public resetEdit = this.asyncEffect<void>(async () => {
    const { formOrig } = this.get();
    this.patchState({ form: formOrig } as Partial<T>);
  });

  public cancelEdit = this.asyncEffect<void>(async () => {
    this.router.navigate(this.backRoute);
  });
}
