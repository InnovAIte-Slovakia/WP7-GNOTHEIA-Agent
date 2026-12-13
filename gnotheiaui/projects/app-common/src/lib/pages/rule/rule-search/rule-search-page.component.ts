// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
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
import { columnsRule } from '../_inc/rule-columns';
import { RuleSearchPageState, RuleSearchPageStore /*, IGridItem*/ } from './rule-search-page.store';

@UntilDestroy()
@Component({
  styleUrls: ['./rule-search-page.component.scss'],
  templateUrl: './rule-search-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    RuleSearchPageStore,
    { provide: PageStore, useExisting: RuleSearchPageStore },
  ],
  standalone: false
})
export class RuleSearchPageComponent extends ReduxPage<RuleSearchPageState, RuleSearchPageStore> {

  override initialPageTitle = this.i18n.translate('rulesAndDataManagement');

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

  public columns: Columns = columnsRule(this.formatters);

  gridOpts = <GridOptions>{
    rowMultiSelectWithClick: true,
  };

  rowDoubleClicked({ data }: RowDoubleClickedEvent) {
    this.router.navigate([this.getUrl(data)]);
  }

  private getUrl({ code }: any) {
    return `/rule/${code}/detail`;
  }

}
