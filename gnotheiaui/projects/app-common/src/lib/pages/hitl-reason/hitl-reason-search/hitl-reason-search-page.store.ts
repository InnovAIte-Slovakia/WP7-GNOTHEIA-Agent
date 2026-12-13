import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ReattachedPage } from '@gdf/ng-base/routing/keep-last-pages-route-reuse-strategy';
import { ModalService } from '@gdf/ng-base/services/modal.service';
import { IPageState, RestState } from '@gdf/ng-base/store/interfaces';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { rql } from '@gdf/ng-base/util/rql';
import { Uri } from '@gjax/uri';
import { UntilDestroy } from '@ngneat/until-destroy';
import { firstValueFrom } from 'rxjs';

export interface HitlReasonSearchPageState extends IPageState {
  form?: any;
  grid?: RestState;
  initialized?: boolean; // only then display form
}

@UntilDestroy()
@Injectable()
export class HitlReasonSearchPageStore extends PageStore<HitlReasonSearchPageState> implements ReattachedPage {

  protected http = inject(HttpClient);
  protected modal = inject(ModalService);

  public grid = this.createRestStore('grid', { url: '/poly-context/hitl-reason/' }, { query: this.buildQuery({}), sort: 'sort(-code)' });

  constructor() {
    super((defaultState) => ({ ...defaultState, form: {} }));
  }

  protected async initPage() {
    await this.loadData();
    this.patchState({ initialized: true });
  }

  reattachedRoute() { this.grid.reload(); } // data could be updated

  public updateForm = this.formUpdater('form');

  public setFilter = this.asyncEffect(async (filterData: any) => {
    const { grid: { query } } = this.get();
    const newQuery = this.buildQuery(filterData);

    if (query == newQuery) { return; }

    this.grid.queryChange(newQuery);
  });

  private async loadData() {
    await this.grid.initLoad();
  }

  public reloadData = this.asyncEffect<void>(async () => {
    await this.grid.reload();
  });

  private buildQuery(query: any) {
    return [
      'eq(meta,true)',
      query.text && rql`or(contains(code,${query.text}),contains(name,${query.text}),contains(description,${query.text}))`,
      query.group?.length && rql`in(hitlReasonGroup,(${query.group.map((i: any) => i.code)}))`,
      query.status?.length && rql`in(workflow.state,(${query.status.map((i: any) => i.code)}))`,
    ].filter(Boolean).join('&');
  }

  reset = this.updater((state) => ({ ...state, form: {} }));

  public deactivateReason = this.asyncEffect<any>(async (data) => {
    const confirm = await firstValueFrom(this.modal.question('msgConfirmDeactivate', true));
    if (!confirm) { return; }
    const { code, _revision } = data;
    const url = Uri.resolveSvcCtx(`/poly-context/hitl-reason/${code}/action/close`);
    await firstValueFrom(this.http.post<any>(url, { _revision, },));
    this.toastr.success(this.i18n.translate('msgActionSuccess'));
    this.grid.reload();
  });

  // Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
  public activateReason = this.asyncEffect<any>(async (data) => {
    const confirm = await firstValueFrom(this.modal.question('msgConfirmActivate', true));
    if (!confirm) { return; }
    const { code, _revision } = data;
    const url = Uri.resolveSvcCtx(`/poly-context/hitl-reason/${code}/action/activate`);
    await firstValueFrom(this.http.post<any>(url, { _revision, },));
    this.toastr.success(this.i18n.translate('msgActionSuccess'));
    this.grid.reload();
  });

}

