// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BadgeCellComponent } from '@app/common/components/grid/badge-cell.component';
import { DateCellComponent } from '@app/common/components/grid/date-cell.component';
import { DateRelativeCellComponent } from '@app/common/components/grid/date-relative-cell.component';
import { DetailLinkCellComponent } from '@app/common/components/grid/detail-link-cell.component';
import { DocPreviewCellComponent } from '@app/common/components/grid/doc-preview-cell.component';
import { EvalReportCellComponent } from '@app/common/components/grid/eval-report-cell.component';
import { FileDetailCellComponent } from '@app/common/components/grid/file-detail-cell.component';
import { QuickDetailCellComponent } from '@app/common/components/grid/quick-detail-cell.component';
import { Columns } from '@gdf/ng-base/components/grid/ag-grid.component';
import { FormatterService } from '@gdf/ng-base/services/formatter.service';
import { TranslateService } from '@gjax/ng-translate';
import { uriBuilder } from '@gjax/uri';
import { AgRendererComponent } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { PolyContextDetailPageComponent } from '../poly-context-detail/poly-context-detail-page.component';
@Component({
  template: `
    @if (display) {
      <span class="proto-status-badge" [ngClass]="modifier">{{ display }}</span>
    }
    `,
  styles: [`
    :host { display: flex; align-items: center; }
    .proto-status-badge {
      display: inline-block;
      background-color: rgba(73, 65, 106, 0.4);
      border: 1px solid #49416a;
      border-radius: 100px;
      padding: 4px 10px;
      color: #c5bee6;
      font-size: 13px;
      font-weight: 500;
      line-height: 1.4;
      white-space: nowrap;
    }
    .proto-status-badge.inprogress {
      background-color: rgba(59, 130, 246, 0.18);
      border-color: rgba(96, 165, 250, 0.4);
      color: #60a5fa;
    }
    .proto-status-badge.eval-ready {
      background-color: rgba(69, 131, 255, 0.15);
      border-color: rgba(69, 131, 255, 0.4);
      color: #9cbdff;
    }
    .proto-status-badge.executing {
      background-color: rgba(69, 131, 255, 0.21);
      border-color: rgba(0, 189, 252, 0.5);
      color: #9cbdff;
    }
    .proto-status-badge.evaluated {
      background-color: rgba(16, 185, 129, 0.15);
      border-color: rgba(16, 185, 129, 0.4);
      color: #10b981;
    }
    .proto-status-badge.warning {
      background-color: rgba(252, 144, 10, 0.2);
      border-color: #fc900a;
      color: #ffc378;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class WorkflowStateBadgeCellComponent implements AgRendererComponent {
  display = '';
  modifier = 'initial';

  agInit(props: ICellRendererParams): void {
    const state = props?.data?.workflow?.state;
    this.modifier = WorkflowStateBadgeCellComponent.modifierOf(state);
    this.display = state?.name ?? '';
  }

  // state codes from /poly-context/version-state/: received, extractingMarkdown,
  // evalReady, executingClaimRules, evaluated, quarantine (keyword fallbacks for unknown codes)
  static modifierOf(state: any): string {
    switch (state?.code) {
      case 'received': return 'initial';
      case 'extractingMarkdown': return 'inprogress';
      case 'evalReady': return 'eval-ready';
      case 'executingClaimRules': return 'executing';
      case 'evaluated': return 'evaluated';
      case 'quarantine': return 'warning';
    }
    const key = `${state?.code ?? ''} ${state?.name ?? ''}`.toLowerCase();
    if (key.includes('quarantin')) { return 'warning'; }
    if (key.includes('ready')) { return 'eval-ready'; }
    if (key.includes('extract') || key.includes('execut') || key.includes('progress')) { return 'inprogress'; }
    if (key.includes('evaluat') || key.includes('active')) { return 'evaluated'; }
    return 'initial';
  }

  refresh(): boolean { return true; }
}

export const columnsPolyContext = () => {
  const columns = <Columns>[
    {
      field: 'claimId.claimId', label: 'claimId', sortable: true, sortProp: 'claimId', flex: 1,
    },
    {
      field: 'policyId', label: 'policyId', sortable: true, flex: 1,
    },
    {
      field: 'version', label: 'polyContextVersion', sortable: true,
    },
    {
      field: 'order', label: 'order', sortable: true,
      cellRenderer: BadgeCellComponent,
      cellRendererParams: ({ data }) => ({ url: uriBuilder`/poly-context/${data?.claimId?.claimId}/${data.version}/detail` }),
      cellClass: 'cell-badge',
    },
    {
      field: 'received', label: 'creationDate', sortable: true, flex: 1, sort: 'desc',
      cellRenderer: DateCellComponent,
    },
    {
      field: 'workflow.state.name', label: 'state', sortable: true, sortProp: 'workflow.state', flex: 1,
      minWidth: 180,
      cellRenderer: WorkflowStateBadgeCellComponent,
      cellClass: 'cell-badge cell-badge-right',
      type: 'rightAligned',
    },
    // {
    //   field: 'system.evalStatus.name', label: 'evalStatus', sortable: true,
    //   sortProp: 'system.evalStatus',
    //   cellRenderer: BadgeCellComponent,
    //   cellClass: 'cell-badge',
    // },
    {
      colId: 'btn',
      label: 'detail',
      cellRenderer: DetailLinkCellComponent,
      cellRendererParams: ({ data }) => ({ url: uriBuilder`/poly-context/${data?.claimId?.claimId}/${data.version}/detail` }),
      // minWidth: CELL_BTN_WIDTH,
      // maxWidth: CELL_BTN_WIDTH,
      lockPosition: 'right',
      cellClass: 'cell-btn',
      pinned: 'right',
      lockVisible: true,
      sortable: false,
    }
  ];
  return columns;
};

export const columnsFiles = (i18n: TranslateService, formatters: FormatterService, page: PolyContextDetailPageComponent) => {
  const columns = <Columns>[
    {
      field: 'fileName', label: 'fileName', sortable: true, flex: 1,
      cellRenderer: FileDetailCellComponent,
    },
    {
      field: 'contentType', label: 'documentType', sortable: true,
      cellClass: 'cell-regular',
    },
    {
      colId: 'btnView',
      label: 'view',
      cellRenderer: DocPreviewCellComponent,
      lockPosition: 'right',
      cellClass: 'cell-btn cell-btn-right',
      headerClass: 'pc-header-right',
      pinned: 'right',
      lockVisible: true,
      sortable: false,
    }
  ];
  return columns;
};

export const columnsEvalHistory = (i18n: TranslateService, formatters: FormatterService, page: PolyContextDetailPageComponent) => {
  const columns = <Columns>[
    { field: 'version.version', label: 'polyContextVersion', sortable: true, },
    { field: 'version.order', label: 'order', sortable: true, },
    { field: 'execution', label: 'evaluation', sortable: true, },
    {
      field: '_revision.modified.date', label: 'when', sortable: true, sort: 'desc',
      cellRenderer: DateRelativeCellComponent,
    },
    { field: 'info.modelName', label: 'model', sortable: true, },
    // No flex here: auto-sized columns then exceed the grid width on narrow screens and
    // the native horizontal scrollbar gets a real scroll range instead of a squeezed
    // column whose overflowing content desynced the scrollbar.
    // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4.1-flash
    {
      field: '_revision.modified.user',
      label: 'user',
      sortable: true,
      valueFormatter: formatters.userFullName,
    },
    // "VIEW" opens the evaluation report dialog (AppDialogService.evalReport)
    // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
    {
      colId: 'btnView',
      label: 'view',
      cellRenderer: EvalReportCellComponent,
      // minWidth: CELL_BTN_WIDTH,
      // maxWidth: CELL_BTN_WIDTH,
      lockPosition: 'right',
      cellClass: 'cell-btn',
      pinned: 'right',
      lockVisible: true,
      sortable: false,
    }
  ];
  return columns;
};

export const columnsVersionHistory = (i18n: TranslateService, formatters: FormatterService, page: PolyContextDetailPageComponent) => {
  const columns = <Columns>[
    { field: 'order', label: 'polyContextVersion', sortable: true, sort: 'desc', },
    {
      field: 'received', label: 'received', sortable: true,
      cellRenderer: DateRelativeCellComponent,
    },
    {
      field: 'quickDetail', label: 'quickDetail', sortable: false, flex: 1,
      cellRenderer: QuickDetailCellComponent,
    },
    { field: 'workflow.state.name', label: 'state', sortable: true, sortProp: 'workflow.state', },
    {
      colId: 'btnView',
      label: 'view',
      cellRenderer: DetailLinkCellComponent,
      cellRendererParams: ({ data }) => ({ title: i18n.translate('view'), url: uriBuilder`/poly-context/${data.claimId?.claimId}/${data.version}/detail` }),
      // minWidth: CELL_BTN_WIDTH,
      // maxWidth: CELL_BTN_WIDTH,
      lockPosition: 'right',
      cellClass: 'cell-btn',
      pinned: 'right',
      lockVisible: true,
      sortable: false,
    }
  ];
  return columns;
};


