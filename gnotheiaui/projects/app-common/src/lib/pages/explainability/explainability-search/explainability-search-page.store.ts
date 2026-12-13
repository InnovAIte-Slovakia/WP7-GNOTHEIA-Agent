// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model deepseek-v4.1-flash
import { inject, Injectable } from '@angular/core';
import { ReattachedPage } from '@gdf/ng-base/routing/keep-last-pages-route-reuse-strategy';
import { IPageState, RestState } from '@gdf/ng-base/store/interfaces';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { rql } from '@gdf/ng-base/util/rql';
import { DownloadService } from '@gjax/ng-core/services/download.service';
import { UntilDestroy } from '@ngneat/until-destroy';

export interface ExplainabilitySearchPageState extends IPageState {
  form?: any;
  grid?: RestState;
  initialized?: boolean; // only then display form
}

@UntilDestroy()
@Injectable()
export class ExplainabilitySearchPageStore extends PageStore<ExplainabilitySearchPageState> implements ReattachedPage {

  private download = inject(DownloadService);

  public grid = this.createRestStore('grid', { url: '/poly-context/explain-request/' }, { query: this.buildQuery({}), sort: 'sort(-code)' });

  constructor() {
    super((defaultState) => ({ ...defaultState, form: {} }));
  }

  protected async initPage() {
    this.applyClaimIdFilter(this.get().queryParams?.claimId);
    await this.loadData();
    this.patchState({ initialized: true });
  }

  reattachedRoute() {
    this.applyClaimIdFilter(this.router.routerState.snapshot.root.queryParams?.claimId);
    this.grid.reload(); // data could be updated
  }

  // Applies the optional ?claimId= query parameter (e.g. from the polycontext detail header chip)
  // to the filter form and grid query before the first/existing data load.
  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4.1-flash
  private applyClaimIdFilter(claimId?: string) {
    if (!claimId) { return; }
    const form = { ...(this.get().form ?? {}), claimId };
    this.patchState({ form });
    this.grid.patchState({ query: this.buildQuery(form) });
  }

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
      query.claimId && rql`contains(claimId,${query.claimId})`,
      query.status?.length && rql`in(workflow.state,(${query.status.map((i: any) => i.code)}))`,
      query.dateFrom && rql`ge(_revision.modified.date,${query.dateFrom}T00:00:00)`,
      query.dateTo && rql`le(_revision.modified.date,${query.dateTo}T00:00:00)`,
    ].filter(Boolean).join('&');
  }

  reset = this.updater((state) => ({ ...state, form: {} }));

}

