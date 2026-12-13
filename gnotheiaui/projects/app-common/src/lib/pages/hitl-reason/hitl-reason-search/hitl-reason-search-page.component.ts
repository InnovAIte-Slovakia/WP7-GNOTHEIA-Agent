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
import { columnsHitlReason } from '../_inc/hitl-reason-columns';
import { HitlReasonSearchPageState, HitlReasonSearchPageStore /*, IGridItem*/ } from './hitl-reason-search-page.store';

@UntilDestroy()
@Component({
  styleUrls: ['./hitl-reason-search-page.component.scss'],
  templateUrl: './hitl-reason-search-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    HitlReasonSearchPageStore,
    { provide: PageStore, useExisting: HitlReasonSearchPageStore },
  ],
  standalone: false
})
export class HitlReasonSearchPageComponent extends ReduxPage<HitlReasonSearchPageState, HitlReasonSearchPageStore> {

  override initialPageTitle = this.i18n.translate('hitlFeedbackReasons');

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

  public columns: Columns = columnsHitlReason(this.formatters, this);

  // Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
  // uniform rows with ~15px top/bottom padding around the tallest cell content (ag-grid v32 has no
  // per-row auto height): worst case is the 4-line description (~66px) -> 66 + 30 padding = 96
  gridOpts = <GridOptions>{
    rowMultiSelectWithClick: true,
    rowHeight: 96,
    headerHeight: 40,
  };

  rowDoubleClicked({ data }: RowDoubleClickedEvent) {
    this.router.navigate([this.getUrl(data)]);
  }

  private getUrl({ code }: any) {
    return `/hitl-reason/${code}/detail`;
  }

}
