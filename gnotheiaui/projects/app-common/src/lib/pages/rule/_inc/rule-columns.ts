// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { AgRendererComponent } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Router } from '@angular/router';
import { LinkCellComponent } from '@app/common/components/grid/link-cell.component';
import { CELL_BTN_WIDTH } from '@app/common/util/consts';
import { Columns } from '@gdf/ng-base/components/grid/ag-grid.component';
import { FormatterService } from '@gdf/ng-base/services/formatter.service';

@Component({
  template: `
    <div class="content-cell">
      <div class="content-text">{{ definition }}</div>
      @if (categoryTag) {
        <div class="content-tag">{{ categoryTag }}</div>
      }
    </div>
    `,
  styles: [':host { display: block; width: 100%; overflow: hidden; min-width: 0; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class ContentCellComponent implements AgRendererComponent {
  definition = '';
  categoryTag = '';

  agInit(props: ICellRendererParams): void {
    const data = props.data || {};
    this.definition = data.definition || '';
    this.categoryTag = data.category || data.categoryName || '';
  }

  refresh(): boolean { return true; }
}

@Component({
  template: `
    @if (code) {
      <span class="product-badge" [attr.title]="code">{{ code }}</span>
    }
    `,
  styles: [`
    :host { display: block; width: 100%; overflow: hidden; min-width: 0; line-height: 1.2; }
    .product-badge {
      display: inline-block;
      max-width: 100%;
      line-height: 1.2;
      vertical-align: middle;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      box-sizing: border-box;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class ProductBadgeCellComponent implements AgRendererComponent {
  code = '';

  agInit(props: ICellRendererParams): void {
    const data = props.data || {};
    this.code = (data.product && data.product.code) ? data.product.code : '';
  }

  refresh(): boolean { return true; }
}

@Component({
  template: `
    <div class="action-buttons">
      <!-- <button type="button" class="action-btn" title="Copy" (click)="onCopy($event)">
        <span class="icon">content_copy</span>
      </button>
      <button type="button" class="action-btn" title="Delete" (click)="onDelete($event)">
        <span class="icon">delete_outline</span>
      </button> -->
      <button type="button" class="action-btn" title="Edit" (click)="onEdit($event)">
        <span class="icon">edit_note</span>
      </button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class ActionsCellComponent implements AgRendererComponent {
  private url = '';

  constructor(private router: Router) { }

  agInit(props: ICellRendererParams & { url?: string }): void {
    this.url = props.url || '';
  }

  onCopy(e: Event): void {
    e.stopPropagation();
  }

  onDelete(e: Event): void {
    e.stopPropagation();
  }

  onEdit(e: Event): void {
    e.stopPropagation();
    if (this.url) {
      this.router.navigate([this.url]);
    }
  }

  refresh(): boolean { return true; }
}

export const columnsRule = (formatters: FormatterService) => <Columns>[
  {
    field: 'businessId', label: 'id', sortable: true,
    cellRenderer: LinkCellComponent,
    cellRendererParams: ({ data }: any) => ({
      url: `/rule/${data.code}/detail`,
      value: data.businessId
    }),
    minWidth: 80,
    maxWidth: 100,
  },
  {
    field: 'definition',
    label: 'ruleContent',
    sortable: true,
    cellRenderer: ContentCellComponent,
    cellClass: 'content-col',
    flex: 1,
  },
  {
    field: 'product.code',
    label: 'productCode',
    sortable: true,
    sortProp: 'product',
    cellRenderer: ProductBadgeCellComponent,
    minWidth: 120,
    maxWidth: 150,
  },
  {
    field: 'validFrom',
    label: 'validFrom',
    sortable: true,
    valueFormatter: formatters.dateTime,
    minWidth: 130,
    maxWidth: 160,
  },
  {
    colId: 'btn',
    label: 'action',
    cellRenderer: ActionsCellComponent,
    cellRendererParams: ({ data }: any) => ({ url: `/rule/${data.code}/detail` }),
    minWidth: CELL_BTN_WIDTH + 60,
    maxWidth: CELL_BTN_WIDTH + 80,
    lockPosition: 'right',
    cellClass: 'cell-btn',
    pinned: 'right',
    lockVisible: true,
    sortable: false,
  }
];

