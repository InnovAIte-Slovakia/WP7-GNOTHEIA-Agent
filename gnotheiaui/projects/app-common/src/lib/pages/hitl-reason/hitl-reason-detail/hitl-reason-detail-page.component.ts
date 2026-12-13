import { ChangeDetectionStrategy, Component, inject, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AppDialogService } from '@app/common/services/app-dialog.service';
import { initFieldsConfig } from '@app/common/util/fields-config';
import { ReduxPage } from '@gdf/ng-base/components/redux-page-base';
import { ModalService } from '@gdf/ng-base/services/modal.service';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { untilDestroyed } from '@ngneat/until-destroy';
import { distinctUntilChanged, filter, Observable } from 'rxjs';
import { getFieldsConfig } from '../_inc/hitl-reason-fields-config';
import { HitlReasonDetailPageState, HitlReasonDetailPageStore } from './hitl-reason-detail-page.store';

@Component({
  selector: 'hitl-reason-detail-page',
  styleUrls: ['./hitl-reason-detail-page.component.scss'],
  templateUrl: './hitl-reason-detail-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    HitlReasonDetailPageStore,
    { provide: PageStore, useExisting: HitlReasonDetailPageStore },
  ],
  standalone: false
})
export class HitlReasonDetailPageComponent extends ReduxPage<HitlReasonDetailPageState, HitlReasonDetailPageStore> {
  override initialPageTitle = '';

  private appDialog = inject(AppDialogService);
  private modal = inject(ModalService);
  public router = inject(Router);

  @ViewChild(NgForm) private form: NgForm;

  public allowed: Record<string, Observable<boolean>>;
  public disabled: Record<string, Observable<boolean>>;
  public visible: Record<string, Observable<boolean>>;
  public hidden: Record<string, Observable<boolean>>;
  public required: Record<string, Observable<boolean>>;
  public data: Record<string, Observable<any>>;

  constructor() {
    super();
    initFieldsConfig(this, getFieldsConfig(this));

    this.store.select(({ routeParams }) => routeParams)
      .pipe(filter((routeParams) => Boolean(routeParams)), distinctUntilChanged(), untilDestroyed(this))
      .subscribe(({ code }) => {
        if (code) {
          this.breadcrumbs = [
            { label: code, url: `/hitl-reason/${code}/detail` },
          ];
        } else {
          this.breadcrumbs = [
            { label: this.i18n.translate('createNewReason') },
          ];
        }
      });
  }

  protected edit() {
    this.store.edit();
  }

  protected cancelEdit() {
    this.store.cancelEdit();
  }

  protected resetEdit() {
    this.store.resetEdit();
  }

  public async submitEdit() {
    if (this.form.invalid) {
      this.form.control.markAllAsTouched();
      this.focusFirstInvalidField();
      return;
    }

    this.store.submitEdit();
  }
}

