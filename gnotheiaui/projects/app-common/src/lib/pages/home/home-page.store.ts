import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IPageState, RestState } from '@gdf/ng-base/store/interfaces';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { rql } from '@gdf/ng-base/util/rql';
import { AppConfig, EnumService, EnvInfoService } from '@gjax/ng-core';
export interface HomePageState extends IPageState {
  form?: any;
  grid?: RestState;
}
@Injectable()
export class HomePageStore extends PageStore<HomePageState> {

  protected enumService = inject(EnumService);
  protected envInfo = inject(EnvInfoService);
  public grid = this.createRestStore('grid', { url: '/poly-context/version-last/' }, { sort: 'sort(-received)' },);

  constructor(private http: HttpClient, private appConfig: AppConfig) {
    super((defaultState) => ({
      ...defaultState,
      form: {},
    }));
  }

  protected async initPage(): Promise<any> {
    if (this.envInfo.hasRole('explainanalyst')) {
      this.router.navigate(['/explainability/search']);
    } else {
      this.grid.initLoad();
    }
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
      query.claimId && rql`contains(claimId,${query.claimId})`,
      query.policyId && rql`contains(policyId,${query.policyId})`,
      query.dateFrom && rql`ge(received,${query.dateFrom}T00:00:00)`,
      query.dateTo && rql`le(received,${query.dateTo}T00:00:00)`,
    ].filter(Boolean).join('&');
  }

  reset = this.updater((state) => ({ ...state, form: {} }));

}
