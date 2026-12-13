import { GridOptions, RowDoubleClickedEvent } from 'ag-grid-community';
import { ChangeDetectionStrategy, Component, ViewChild, inject } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { UserInfoService } from '@app/common/services/user-info.service';
import { debounceFilterData } from '@app/common/util/debounce-filter-data';
import { Columns } from '@gdf/ng-base/components/grid/ag-grid.component';
import { ReduxPage } from '@gdf/ng-base/components/redux-page-base';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { columnsExplainability } from '../_inc/explainability-columns';
import { ExplainabilitySearchPageState, ExplainabilitySearchPageStore /*, IGridItem*/ } from './explainability-search-page.store';

@UntilDestroy()
@Component({
  styleUrls: ['./explainability-search-page.component.scss'],
  templateUrl: './explainability-search-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    ExplainabilitySearchPageStore,
    { provide: PageStore, useExisting: ExplainabilitySearchPageStore },
  ],
  standalone: false
})
export class ExplainabilitySearchPageComponent extends ReduxPage<ExplainabilitySearchPageState, ExplainabilitySearchPageStore> {

  override initialPageTitle = this.i18n.translate('explainability');

  @ViewChild('filterForm') public form: NgForm;

  public userInfo = inject(UserInfoService);
  public router = inject(Router);

  constructor() {
    super();

    this.store.select(({ form }) => form).pipe(
      debounceFilterData(() => this.form, ['text']),
      untilDestroyed(this)
    ).subscribe((data) => this.store.setFilter(data));
  }

  // Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model deepseek-v4.1-flash
  public columns: Columns = columnsExplainability(this.formatters);

  gridOpts = <GridOptions>{
    rowMultiSelectWithClick: true,
  };

  rowDoubleClicked({ data }: RowDoubleClickedEvent) {
    this.router.navigate([this.getUrl(data)]);
  }

  private getUrl({ code }: any) {
    return `/explainability/${code}/detail`;
  }

}
