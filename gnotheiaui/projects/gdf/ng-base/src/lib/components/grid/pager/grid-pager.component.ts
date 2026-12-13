import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Optional, Output, ViewChild } from '@angular/core';
import { NgModel } from '@angular/forms';
import { isNumber } from 'lodash-es';
import { AgGridComponent } from '../ag-grid.component';

@Component({
  selector: 'grid-pager',
  styleUrls: ['./grid-pager.component.scss'],
  templateUrl: './grid-pager.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class GridPagerComponent implements OnChanges {

  @Input() currentPage: number;
  @Input() pageSize: number;
  @Input() recordsCount: number;
  @Input() showSelectedCount: boolean;
  @Input() selectedCount: number;

  pagesCount: number;
  from: number;
  to: number;

  private _pageSizes: Array<{ val: number }>;
  private defPageSizes: Array<{ val: number }> = [10, 25, 50, 100].map((val) => ({ val }));

  @Input() set pageSizes(pageSizes: Array<{ val: number } | number>) {
    this._pageSizes = pageSizes?.map((val) => isNumber(val) ? { val } : val);
  }

  get pageSizes() {
    return this._pageSizes || this.defPageSizes;
  }

  @ViewChild('pageInput') pageInputModel: NgModel;

  @Output() readonly pageChange = new EventEmitter<number>();
  @Output() readonly loadRecordsCount = new EventEmitter<void>();
  @Output() readonly pageSizeChange = new EventEmitter<number>();

  constructor(@Optional() private agGrid: AgGridComponent) {

  }

  ngOnChanges() {
    if (this.pageSize == null || this.currentPage == null) {
      return;
    }

    this.pagesCount = this.recordsCount == null ? null : Math.ceil(this.recordsCount / this.pageSize);
    this.from = this.recordsCount === 0 ? 0 : this.pageSize * this.currentPage + 1;
    this.to = Math.min(this.pageSize * (this.currentPage + 1), this.recordsCount == null ? Infinity : this.recordsCount);
  }

}

