import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ReattachedPage } from '@gdf/ng-base/routing/keep-last-pages-route-reuse-strategy';
import { IPageState, RestState } from '@gdf/ng-base/store/interfaces';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { rql } from '@gdf/ng-base/util/rql';
import { DownloadService } from '@gjax/ng-core/services/download.service';
import { UntilDestroy } from '@ngneat/until-destroy';

export interface RuleSearchPageState extends IPageState {
  form?: any;
  grid?: RestState;
  initialized?: boolean; // only then display form
}

@UntilDestroy()
@Injectable()
export class RuleSearchPageStore extends PageStore<RuleSearchPageState> implements ReattachedPage {

  private httpClient = inject(HttpClient);
  private download = inject(DownloadService);

  public grid = this.createRestStore('grid', { url: '/rule/sbvr-rule/' }, { query: this.buildQuery({}), sort: 'sort(-code)' });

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
      'eq(workflow.state,active)',
      query.text && rql`contains(definition,${query.text})`,
      query.product?.length && rql`in(product,(${query.product.map((i: any) => i.code)}))`,
      query.coverage?.length && rql`in(coverage,(${query.coverage.map((i: any) => i.code)}))`,
      query.subject?.length && rql`in(subject,(${query.subject.map((i: any) => i.code)}))`,
    ].filter(Boolean).join('&');
  }

  reset = this.updater((state) => ({ ...state, form: {} }));

}

