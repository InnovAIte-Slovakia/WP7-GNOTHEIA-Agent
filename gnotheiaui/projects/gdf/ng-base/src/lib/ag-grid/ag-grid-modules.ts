// Generated/modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash:
// curated ag-grid community module registration (bundle plan WP5) — replaces AllCommunityModule.
// The 25 other community modules are unused across the workspace (zero references: no column
// filters — filtering is fully server-side RQL, no cell editors, no CSV export implementations,
// no pagination/side bar/status bar/pinned rows/grid state quick filter etc.). This list is the
// single source of truth shared by the ng-base and app-common registration points to prevent
// drift; ng-base itself only needs the row model at standalone level. Any missed feature is
// surfaced by ag-grid dev validation at smoke time ("... is not registered" console error).
import {
  CellStyleModule, ClientSideRowModelModule, ClientSideRowModelApiModule, RowSelectionModule, ColumnApiModule,
  RowApiModule, GridStateModule, RenderApiModule, EventApiModule, ColumnAutoSizeModule,
  DragAndDropModule, RowDragModule, RowStyleModule, ColumnHoverModule, TooltipModule,
  LocaleModule, RowAutoHeightModule, ValueCacheModule
} from 'ag-grid-community';

// Modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash: CellStyleModule added — 652 `cellClass`
// colDef usages (cell-muted markers, action cells); caught by the dev-validation net on the first browser smoke
// (error #200 module CellStyle not registered).

export const AG_GRID_COMMUNITY_MODULES = [
  ClientSideRowModelModule,
  ClientSideRowModelApiModule,
  RowSelectionModule,
  ColumnApiModule,
  RowApiModule,
  GridStateModule,
  RenderApiModule,
  EventApiModule,
  ColumnAutoSizeModule,
  DragAndDropModule,
  RowDragModule,
  RowStyleModule,
  ColumnHoverModule,
  CellStyleModule,
  TooltipModule,
  LocaleModule,
  RowAutoHeightModule,
  ValueCacheModule,
];
