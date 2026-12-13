import { Directive, Input, OnChanges, Self, SimpleChange, SimpleChanges } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { ComponentStore } from '@ngrx/component-store';
import { IRestReadComponentStore, RestState } from '../../store/interfaces';
import { AgGridComponent } from './ag-grid.component';


@UntilDestroy()
@Directive({
  selector: '[gridRestStore]',
  standalone: false
})
export class GridRestStoreDirective implements OnChanges {

  @Input() public gridRestStore: ComponentStore<RestState> & IRestReadComponentStore;

  constructor(@Self() private agGrid: AgGridComponent) {
    agGrid.onlySortEvent = true;
  }


  ngOnChanges(changes: SimpleChanges): void {
    // malo by to ist aj cez host binding, ale nejak to nejde

    if ('gridRestStore' in changes && this.gridRestStore) {
      this.gridRestStore.select(({ data }) => data)
        .pipe(untilDestroyed(this))
        .subscribe((data) => {
          const previousValue = this.agGrid.rowData;
          this.agGrid.rowData = data;
          this.agGrid.ngOnChanges({ rowData: new SimpleChange(previousValue, data, false) });
          this.agGrid.cd.markForCheck();
        });

      this.gridRestStore.select(({ paging }) => paging)
        .pipe(untilDestroyed(this))
        .subscribe((paging) => {
          const previousValue = this.agGrid.paging;
          this.agGrid.paging = paging;
          this.agGrid.ngOnChanges({ rowData: new SimpleChange(previousValue, paging, false) });
          this.agGrid.cd.markForCheck();
        });

      this.gridRestStore.select(({ loading }) => loading)
        .pipe(untilDestroyed(this))
        .subscribe((loading) => {
          const previousValue = this.agGrid.loading;
          this.agGrid.loading = loading;
          this.agGrid.ngOnChanges({ rowData: new SimpleChange(previousValue, loading, false) });
          this.agGrid.cd.markForCheck();
        });

      this.gridRestStore.select(({ sort }) => sort)
        .pipe(untilDestroyed(this))
        .subscribe((sort) => {
          this.agGrid.tryUpdateSortIfNoMatch(sort);
          this.agGrid.cd.markForCheck();
        });

      this.agGrid.pageChange
        .pipe(untilDestroyed(this))
        .subscribe((evt) => this.gridRestStore.pageChange(evt));

      this.agGrid.pageSizeChange
        .pipe(untilDestroyed(this))
        .subscribe((evt) => this.gridRestStore.pageSizeChange(evt));

      this.agGrid.loadRecordsCount
        .pipe(untilDestroyed(this))
        .subscribe(() => this.gridRestStore.loadRecordsCount());

      this.agGrid.sortChanged
        .pipe(untilDestroyed(this))
        .subscribe((evt) => this.gridRestStore.sortChange(evt));
    }
  }


}

