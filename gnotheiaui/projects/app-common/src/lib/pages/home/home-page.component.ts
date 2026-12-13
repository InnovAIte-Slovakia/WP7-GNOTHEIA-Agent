import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { debounceFilterData } from '@app/common/util/debounce-filter-data';
import { Columns } from '@gdf/ng-base/components/grid/ag-grid.component';
import { ReduxPage } from '@gdf/ng-base/components/redux-page-base';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { columnsPolyContext } from '../poly-context/_inc/poly-context-columns';
import { HomePageState, HomePageStore } from './home-page.store';
@UntilDestroy()
@Component({
  styleUrls: ['./home-page.component.scss'],
  templateUrl: './home-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    HomePageStore,
    { provide: PageStore, useExisting: HomePageStore },
  ],
  standalone: false
})
export class HomePageComponent extends ReduxPage<HomePageState, HomePageStore> {

  public columns: Columns = columnsPolyContext();

  @ViewChild('filterForm') public form: NgForm;

  constructor() {
    super();

    this.store.select(({ form }) => form).pipe(
      debounceFilterData(() => this.form, ['claimId', 'policyId']),
      untilDestroyed(this)
    ).subscribe((data) => this.store.setFilter(data));
  }

}
