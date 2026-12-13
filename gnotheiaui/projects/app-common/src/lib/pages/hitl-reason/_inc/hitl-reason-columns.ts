import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Router } from '@angular/router';
import { CELL_BTN_WIDTH } from '@app/common/util/consts';
import { Columns } from '@gdf/ng-base/components/grid/ag-grid.component';
import { FormatterService } from '@gdf/ng-base/services/formatter.service';
import { AgRendererComponent } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { HitlReasonSearchPageComponent } from '../hitl-reason-search/hitl-reason-search-page.component';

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

// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
@Component({
  template: `
    <a class="code-pill" [routerLink]="url">{{ value }}</a>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class CodePillCellComponent implements AgRendererComponent {
  url = '';
  value = '';

  agInit(props: ICellRendererParams & { url?: string; value?: string }): void {
    this.url = props.url || '';
    this.value = props.value ?? props?.data?.code ?? '';
  }

  refresh(): boolean { return true; }
}

@Component({
  template: `
    @if (value) {
      <span class="group-badge" [ngClass]="category">{{ value }}</span>
    }
    `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class GroupBadgeCellComponent implements AgRendererComponent {
  value = '';
  category = 'other';

  agInit(props: ICellRendererParams): void {
    const group = props?.data?.hitlReasonGroup;
    this.value = group?.name ?? '';
    this.category = GroupBadgeCellComponent.categoryOf(group);
  }

  // prototypes hitl-reasons design: category-colored badges (doc / rule / data / output / other)
  static categoryOf(group: any): string {
    const key = `${group?.code ?? ''} ${group?.name ?? ''}`.toLowerCase();
    if (key.includes('doc')) { return 'doc'; }
    if (key.includes('rule')) { return 'rule'; }
    if (key.includes('data') || key.includes('context') || key.includes('meta')) { return 'data'; }
    if (key.includes('output') || key.includes('rec') || key.includes('reasoning')) { return 'output'; }
    return 'other';
  }

  refresh(): boolean { return true; }
}

@Component({
  template: `
    @if (value) {
      <span class="state-badge" [ngClass]="modifier">{{ value }}</span>
    }
    `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class StateBadgeCellComponent implements AgRendererComponent {
  value = '';
  modifier = '';

  agInit(props: ICellRendererParams): void {
    const state = props?.data?.workflow?.state;
    this.value = state?.name ?? '';
    this.modifier = StateBadgeCellComponent.modifierOf(state);
  }

  static modifierOf(state: any): string {
    const key = `${state?.code ?? ''} ${state?.name ?? ''}`.toLowerCase();
    if (key.includes('inactive') || key.includes('deactivat') || key.includes('archiv') || key.includes('retired')) { return 'inactive'; }
    if (key.includes('active')) { return 'active'; }
    return '';
  }

  refresh(): boolean { return true; }
}

// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
// deactivate is available only while the row exposes the 'close' action; 'activate' toggles it back
@Component({
  template: `
    <div class="action-buttons">
      <button type="button" class="action-btn" title="{{'edit' | translate}}" (click)="onEdit($event)">
        <span class="icon">edit_note</span>
      </button>
      @if (hasActivate) {
        <button type="button" class="action-btn" title="{{'activateReason' | translate}}" (click)="onActivate($event)">
          <span class="icon">check</span>
        </button>
      }
      @if (hasClose) {
        <button type="button" class="action-btn" title="{{'deactivateReason' | translate}}" (click)="onDeactivate($event)">
          <span class="icon">close</span>
        </button>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class ActionsCellComponent implements AgRendererComponent {
  private url = '';
  private page: HitlReasonSearchPageComponent;
  private data: any;
  hasClose = false;
  hasActivate = false;

  constructor(private router: Router) { }

  agInit(props: ICellRendererParams & { url?: string; page?: HitlReasonSearchPageComponent }): void {
    this.url = props.url || '';
    this.page = props.page;
    this.data = props.data;
    const actions = props.data?._meta?.actions ?? {};
    this.hasClose = !!actions.close;
    this.hasActivate = !!actions.activate;
  }

  onDeactivate(e: Event): void {
    e.stopPropagation();
    if (!this.hasClose) { return; }
    this.page.store.deactivateReason(this.data);
  }

  onActivate(e: Event): void {
    e.stopPropagation();
    if (!this.hasActivate) { return; }
    this.page.store.activateReason(this.data);
  }

  onEdit(e: Event): void {
    e.stopPropagation();
    if (this.url) {
      this.router.navigate([this.url]);
    }
  }

  refresh(): boolean { return true; }
}

export const columnsHitlReason = (formatters: FormatterService, page: HitlReasonSearchPageComponent) => <Columns>[
  {
    field: 'code', label: 'code', sortable: true,
    cellRenderer: CodePillCellComponent,
    cellRendererParams: ({ data }: any) => ({
      url: `/hitl-reason/${data.code}/detail`,
      value: data.code
    }),
    cellClass: 'hr-code-col',
    // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/qwen3.8-flash-next
    // nowrap pill fits fully + cell padding; ratio ~prototype CODE share
  },
  {
    field: 'hitlReasonGroup.name',
    label: 'group',
    sortable: true,
    sortProp: 'hitlReasonGroup',
    cellRenderer: GroupBadgeCellComponent,
  },
  {
    field: 'name',
    label: 'name',
    sortable: true,
    cellClass: 'hr-name-col',
    // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/qwen3.8-flash-next
    // wrap full name text in-cell (ag-grid v32), tooltip shows the whole text
    wrapText: true,
    tooltipField: 'name',
    maxWidth: 100,
  },
  {
    field: 'description',
    label: 'description',
    sortable: true,
    cellClass: 'hr-desc-col',
    // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/qwen3.8-flash-next
    // wrap the whole description text; rows are sized for the resulting number of lines (ag-grid v32)
    wrapText: true,
    tooltipField: 'description',
    maxWidth: 200,
  },
  {
    field: 'workflow.state.name',
    label: 'state',
    sortable: true,
    sortProp: 'workflow.state',
    cellRenderer: StateBadgeCellComponent,
    cellClass: 'hr-state-col',
    // minWidth: 120,
    // maxWidth: 150,
  },
  {
    colId: 'btn',
    label: 'action',
    cellRenderer: ActionsCellComponent,
    cellRendererParams: ({ data }: any) => ({ url: `/hitl-reason/${data.code}/detail`, page }),
    minWidth: CELL_BTN_WIDTH + 60,
    maxWidth: CELL_BTN_WIDTH + 80,
    lockPosition: 'right',
    cellClass: 'cell-btn',
    pinned: 'right',
    lockVisible: true,
    sortable: false,
  }
];

