import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { debounceFilterData } from '@app/common/util/debounce-filter-data';
import { Columns } from '@gdf/ng-base/components/grid/ag-grid.component';
import { IBreadcrumbItem, ReduxPage } from '@gdf/ng-base/components/redux-page-base';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { EnumRiskGroupPageState, EnumRiskGroupPageStore } from './enum-risk-group-page.store';

@UntilDestroy()
@Component({
  styleUrls: ['./enum-risk-group-page.component.scss'],
  templateUrl: './enum-risk-group-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    EnumRiskGroupPageStore,
    { provide: PageStore, useExisting: EnumRiskGroupPageStore },
  ],
  standalone: false
})
export class EnumRiskGroupPageComponent extends ReduxPage<EnumRiskGroupPageState, EnumRiskGroupPageStore> {

  override initialPageTitle = this.i18n.translate('risk');
  protected override initialBreadcrumbs: IBreadcrumbItem[] = [
    { label: this.i18n.translate('rulesAndDataManagement') },
    { label: this.i18n.translate('risk') }
  ];

  @ViewChild('filterForm') public form: NgForm;

  constructor() {
    super();

    this.store.select(({ form }) => form).pipe(
      debounceFilterData(() => this.form, ['search']),
      untilDestroyed(this)
    ).subscribe((data) => this.store.setFilter(data));
  }

  public columns: Columns = [
    {
      field: 'code',
      label: 'code',
      sortable: true,
      sort: 'asc',
    },
    {
      field: 'name',
      label: 'name',
      sortable: true,
      minWidth: 160,
      flex: 1,
      cellRenderer: (params: any) => {
        // Escape value to prevent XSS
        const val = String(params.value || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
        return `<span class="type-badge">${val}</span>`;
      },
    },
    {
      field: 'disabled',
      label: 'disabled',
      sortable: true,
      valueFormatter: this.formatters.boolean,
    },
  ];

}
