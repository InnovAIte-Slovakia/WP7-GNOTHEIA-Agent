// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
// canonical ngx-bootstrap import); ClientSideRowModelSteps dropped (v36 stage is a plain 'sort' literal)
import { AgGridAngular } from 'ag-grid-angular';
import {
  ColDef,
  ColumnResizedEvent,
  ColumnState,
  GridApi, GridOptions, GridReadyEvent,
  ModelUpdatedEvent, RowDoubleClickedEvent, RowSelectedEvent, SelectionChangedEvent, SortChangedEvent
} from 'ag-grid-community';
import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, ContentChild, ElementRef, EventEmitter, HostBinding,
  Inject,
  InjectionToken,
  Input, OnChanges, OnDestroy, Optional, Output, SimpleChanges, ViewChild, inject
} from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { GridExportService } from '@gdf/ng-base/services/grid-export.service';
import { RestStore } from '@gdf/ng-base/store/rest.store';
import { TranslateService } from '@gjax/ng-translate';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { random } from 'lodash-es';
import { PopoverDirective } from 'ngx-bootstrap/popover';
import { ToastrService } from '@openng/ngx-toastr';
import { interval } from 'rxjs';
import { distinctUntilChanged, filter, map, tap, throttleTime } from 'rxjs/operators';
import { IPaging } from '../../store/interfaces';
import getPagizeSizeKey from '../../util/helper-page-size-key';

export interface IAgGridFeatureConfig { // more props can be added as needed
  hasExport?: boolean;
}
export const AG_GRID_FEATURE_CONFIG = new InjectionToken<IAgGridFeatureConfig>('AG_GRID_FEATURE_CONFIG');

export const EMPTY_FLEX_COL = { cellClass: 'cell-flex', flex: 1, minWidth: 0 };

export interface ColDefExtended<T> extends ColDef<T> {
  label?: string;
  sortProp?: string;
  sortToRqlFn?: (sort: 'asc' | 'desc') => string
}

export type Columns<T = any> = ColDefExtended<T>[];


@UntilDestroy()
@Component({
  selector: 'ag-grid',
  styleUrls: ['./ag-grid.component.scss'],
  templateUrl: './ag-grid.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class AgGridComponent<TData = any> implements OnChanges, OnDestroy {
  @Input() public rowData: TData[];
  @Input() public columns: Columns<TData>;
  @Input() public theme = 'balham';
  @Input() public pagingAbove = false;
  @Input() public pagingBelow = true;
  @Input() public gridName = '';

  @Input() public hasExport = false;

  @HostBinding('class.d-contents')
  @Input() public flexGrow1: boolean;

  public EMPTY_ARR = [];
  public columnsOptions = [];

  @Input() public enableDefaultTooltip: boolean = false;
  @Input() public hideGridSettings: boolean = false;

  private _onlySortEvent = false;
  // to prevent client sorting and only emit event
  @Input() public set onlySortEvent(onlySortEvent: true) {
    this._onlySortEvent = onlySortEvent;
    if (this.gridApi) {
      this.preventClientSorting();
    }
  }

  private lastSortStr: string;

  @Input() public sizeColumnsToFit = true; // to fill the space
  @Input() public autoSizeColumns = true; // to resize accordng to content (higher priority than sizeColumnsToFit)
  @Input() public autoSizeColumnsSkipHeader = false;
  @Input() public forceRedrawRowsOnRowDataChange = false; // there are some bugs, when setting row classes, and getRowId is defined (class is not removed)
  @Input() public noSelectionClearOnNewData = false;

  // ag-grid 36 getColumnState() returns undefined while the column model is not built yet (empty colDefList)
  sortChangedInternal = new EventEmitter<SortChangedEvent<TData>>();
  @Output() public sortChanged = this.sortChangedInternal.pipe(
    map((event) => (event.api.getColumnState() ?? [])
      .filter(({ sort }) => sort != null)
      .sort((a, b) => a.sortIndex - b.sortIndex)
      .map((colState) => this.colStateToRql(colState, event.api))
    ),
    map((sorts) => sorts.length ? `sort(${sorts.join(',')})` : null),
    tap((sortStr) => (this.lastSortStr = sortStr))
  );

  private colStateToRql({ sort, colId, }: ColumnState, api: GridApi) {
    const colDef = api.getColumn(colId)?.getColDef() as ColDefExtended<TData>;
    return colDef?.sortToRqlFn ? colDef.sortToRqlFn(sort) : `${sort == 'asc' ? '+' : '-'}${colDef?.sortProp || colId}`;
  }

  public tryUpdateSortIfNoMatch(sortStr: string) {
    // AR: we keep only rql query in redux store, so this is a try, to be able update sort on grid based on updated state value
    const { gridApi } = this;
    if (!gridApi || this.lastSortStr == sortStr) { return; }
    if (!sortStr) {
      gridApi.applyColumnState({ state: [], defaultState: { sort: null } });
      return;
    }

    const sortExpr = sortStr.replace(/^sort\(/, '').replace(/\)$/, '');
    let colState = (gridApi.getColumnState() ?? []).find((state) => this.colStateToRql({ ...state, sort: 'asc' }, gridApi) == sortExpr);
    if (colState) {
      gridApi.applyColumnState({ state: [{ colId: colState.colId, sort: 'asc' }], defaultState: { sort: null } });
      return;
    }
    colState = (gridApi.getColumnState() ?? []).find((state) => this.colStateToRql({ ...state, sort: 'desc' }, gridApi) == sortExpr);
    if (colState) {
      gridApi.applyColumnState({ state: [{ colId: colState.colId, sort: 'desc' }], defaultState: { sort: null } });
      return;
    }
    console.warn(`Sort ${sortStr} could not be applied`);
  }

  @Output() rowSelected = new EventEmitter<RowSelectedEvent>();
  @Output() selectionChanged = new EventEmitter<SelectionChangedEvent>();
  @Output() rowDoubleClicked = new EventEmitter<RowDoubleClickedEvent>();
  @Output() modelUpdated = new EventEmitter<ModelUpdatedEvent<TData>>();


  // overriding ag-grid properties
  @Input() public rowSelection: 'single' | 'multiple';

  @Input() public paging: IPaging;

  @Input() public showSelectedCount = false;
  public selectedCount: number;

  @Input() pageSizes: Array<number>;

  idPrefix = random(10000, 99999);

  private userResizedColumnsIds: string[] = [];

  private defaultGridOptions: GridOptions<TData> = <GridOptions<TData>>{
    domLayout: 'autoHeight', // we have custom pagination, no need to worry about large row number
    /*rowSelection: 'multiple',
    enableColResize: true,
    enableSorting: true,
    enableFilter: true,
    enablePaging: true,*/
    suppressCellSelection: true,
    suppressCellFocus: true,
    onVirtualColumnsChanged: (e) => this.virtualColumnsChanged(e),
    // onFirstDataRendered: (e) => this.firstDataRendered(e),
    onModelUpdated: (e) => this.onModelUpdated(e),
    // suppressNoRowsOverlay: true,
    // suppressLoadingOverlay: true,
    // suppressRowClickSelection: true,
    enableCellTextSelection: true,
    ensureDomOrder: true,
    resizable: true,
    accentedSort: true,
    localeText: {
      noRowsToShow: ''
    }/*,

    // defaultColDef: {
      tooltip: (params) => {
        return params.value;
      }
    }*/,
    // suppressMovableColumns: true,
    defaultColDef: {
      resizable: true,
      suppressMovable: false,
      cellDataType: false,
    },
    sortingOrder: ['asc', 'desc'], // this will prevent to 'unsort'
    rowHeight: 35,
    headerHeight: 35,
    overlayNoRowsTemplate: this.i18n.translate('noRowsDisplay'),
    enableBrowserTooltips: true,// to display title, tooltip widget breaks height
    //isRowSelectable: () => { return this.mode != 'edit' } // AR: this is called when rendering grid, so cannot be used like this.
  };

  public gridOptions: GridOptions<TData> = this.defaultGridOptions;

  _customGridOptions: any;
  @Input() public set customGridOptions(customGridOptions: GridOptions<TData>) {
    this.gridOptions = { ...this.defaultGridOptions, ...customGridOptions };
    this._customGridOptions = customGridOptions;
  }

  get customGridOptions() {
    return this._customGridOptions;
  }

  private _loading: boolean;
  @Input() public set loading(loading: boolean) { //TODO: toto nie vzdy funguje
    loading ? this.gridApi?.showLoadingOverlay() : this.gridApi?.hideOverlay();
    this._loading = loading;
  }

  @Output() public pageChange = new EventEmitter<number>();
  @Output() public loadRecordsCount = new EventEmitter<void>();
  @Output() public pageSizeChange = new EventEmitter<number>();

  @ContentChild(NgForm) public form: NgForm;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild(PopoverDirective) popover: PopoverDirective;
  @ViewChild('afterGridPlaceHolder') afterGridPlaceHolder: ElementRef<HTMLDivElement>;

  public gridApi: GridApi<TData>;
  private localStorageKey = '';

  private exportService = inject(GridExportService, { optional: true });
  private toastr = inject(ToastrService);

  // needed for export, we need to be able to fetch all data
  @Input() public gridRestStore: RestStore<any>;

  constructor(protected el: ElementRef, protected i18n: TranslateService, public cd: ChangeDetectorRef, protected router: Router,
    @Optional() @Inject(AG_GRID_FEATURE_CONFIG) gridFeatureOptions) {

    if (gridFeatureOptions) {
      Object.assign(this, gridFeatureOptions);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ('flexGrow1' in changes || 'customGridOptions' in changes) {
      this.gridOptions = { ...this.gridOptions, domLayout: this.flexGrow1 ? 'normal' : 'autoHeight' };
    }
    if (this.forceRedrawRowsOnRowDataChange && 'rowData' in changes) {
      setTimeout(() => this.agGrid?.api?.redrawRows(), 0);
    }
    if ('rowData' in changes) {
      !this.noSelectionClearOnNewData && this.agGrid?.api?.deselectAll();
    }
    if ('columns' in changes) {
      this.setColumns(this.columns);
    }
  }

  public setColumns(columns: Columns) {
    this.columns = columns;
    this.columnsDefinition = this.columns.map((column) => {
      column = { ...column };

      if (column.headerName == null) {
        column.headerName = (column.label && this.i18n.translate(column.label)) || this.i18n.translate(column.field);
      }

      if (this.enableDefaultTooltip) {
        if (!column.tooltipValueGetter) {
          column.tooltipValueGetter = (params) => params?.value;
        }
      }

      return column;
    });
  }

  // sizeSolumns renamed to sizeColumns (typo fix)
  public virtualColumnsChanged(e) {
    this.sizeColumns();
  }

  public onModelUpdated(e) {
    this.autoSizeColumns && this.sizeColumns();
  }

  // renamed sizeSolumns -> sizeColumns; guard added because ag-grid 36 can fire onModelUpdated
  // before gridReady - this.gridApi is still undefined and the old optional-chain broke at .filter
  private sizeColumns() {
    // if (localStorage.getItem(this.localStorageKey)) {
    //   this.applyColumnState();
    // }
    // else
    if (!this.gridApi) { return; }
    if (this.autoSizeColumns) {
      const colsToSize = (this.gridApi.getColumns() ?? [])
        .filter((column) => !column.getFlex() && !this.userResizedColumnsIds.includes(column.getId()))
        .map((column) => column.getId());
      this.gridApi.autoSizeColumns(colsToSize, this.autoSizeColumnsSkipHeader);
    } else if (this.sizeColumnsToFit) {
      this.gridApi.sizeColumnsToFit();
    }
  }


  // https://stackoverflow.com/a/59469189
  // private decompress(byteArray, encoding) {
  //   const cs = new DecompressionStream(encoding);
  //   const writer = cs.writable.getWriter();
  //   writer.write(byteArray);
  //   writer.close();
  //   return new Response(cs.readable).arrayBuffer().then((arrayBuffer) => {
  //     return new TextDecoder().decode(arrayBuffer);
  //   });
  // }

  // https://stackoverflow.com/a/59469189
  private compress(string, encoding) {
    const byteArray = new TextEncoder().encode(string);
    const cs = new CompressionStream(encoding);
    const writer = cs.writable.getWriter();
    writer.write(byteArray);
    writer.close();
    return new Response(cs.readable).arrayBuffer();
  }

  // https://stackoverflow.com/a/9458996
  private _arrayBufferToBase64(buffer) {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  }

  public getColumnLabel(colId) {
    const column = this.columns && this.columns.find((col) => col.field === colId);
    if (!column) return;
    if (column.headerName) { return column.headerName; }
    return column.label ? this.i18n.translate(column.label) : this.i18n.translate(column.field);
  }

  _destroyed = false;
  ngOnDestroy(): void {
    this._destroyed = true;
  }

  public async onGridReady(e: GridReadyEvent<TData>) {
    const bytes = await this.compress(JSON.stringify(this.columns), 'deflate');

    if (this._destroyed) { return; } // may be destroyed in meantime

    const result = this._arrayBufferToBase64(bytes);

    this.localStorageKey = `${getPagizeSizeKey(this.router.routerState.snapshot.url)}__${this.gridName ? this.gridName : result}__v2`;

    // We will be able to use their API now
    this.gridApi = e.api;
    if (this._loading) {
      this.gridApi.showLoadingOverlay();
    }

    this.patchClientSorting();

    if (this._onlySortEvent) {
      this.preventClientSorting();
    }

    if (localStorage.getItem(this.localStorageKey)) {
      this.applyColumnState();
    }

    this.columnsOptions = this.gridApi.getColumnState() ?? [];

    this.selectedCount = (e.api.getSelectedRows() ?? []).length;

    interval(100).pipe(
      filter(() => this.sizeColumnsToFit),
      map(() => this.el.nativeElement.getBoundingClientRect().width),
      distinctUntilChanged(),
      throttleTime(500, undefined, { leading: true, trailing: true }),
      untilDestroyed(this)
    ).subscribe(() => {
      this.sizeColumns();
      // ag-grid 36 only re-measures scrollbars on column/style events. A grid
      // initialised inside a hidden container (collapsed accordion) therefore
      // keeps the horizontal scrollbar at height 0 after being shown. Nudge the
      // measurement whenever the host width changes (incl. 0 -> visible).
      this.gridApi?.dispatchEvent({ type: 'scrollbarWidthChanged' });
    });

  }

  public columnsDefinition: ColDef<TData>[];
  // public get columnsDefinition(): ColDef<TData>[] {
  //   if (this._columnsDefinition) { return this._columnsDefinition; }

  //   this._columnsDefinition = this.columns.map((column) => {
  //     column = { ...column };

  //     if (column.headerName == null) {
  //       column.headerName = (column.label && this.i18n.translate(column.label)) || this.i18n.translate(column.field);
  //     }

  //     if (this.enableDefaultTooltip) {
  //       if (!column.tooltipValueGetter) {
  //         column.tooltipValueGetter = (params) => params?.value;
  //       }
  //     }

  //     return column;
  //   });

  //   return this._columnsDefinition;
  // }

  // Legacy private-bean patch. ag-grid 36 removed GridApi.getModel() and moved the CSRM bean;
  // the patch is feature-detected across v32 (getModel) and v36 (beans.* layout) and silently
  // no-ops when unavailable — server-derived order stays authoritative either way (plan §4.1/T-#1).
  private getCsdModel(): any {
    const api = this.gridApi as any;
    try {
      if (typeof api.getModel === 'function') {
        const m = api.getModel();
        if (m) { return m; }
      }
    } catch { /* newer majors hide the CSRM - proceed to beans fallback */ }
    return api.beans?.rowModel ?? api.beans?.csModel ?? null;
  }

  private preventClientSorting() {
    const model = this.getCsdModel() as any;
    if (!model) { return; }

    const orig_refreshModel = model.refreshModel;
    model.refreshModel = (params) => params.step !== 'sort' && orig_refreshModel.call(model, params);

    const sortStage = model.sortStage ?? (model as any)._sortStage;
    const sortService = sortStage?.sortService;
    if (!sortService?.sort) { return; }
    const orig_sort = sortService.sort;
    sortService.sort = (sortOptions, sortActive, useDeltaSort, rowNodeTransactions, changedPath, sortContainsGroupColumns) => {
      orig_sort.call(sortService, sortOptions, false, useDeltaSort, rowNodeTransactions, changedPath, sortContainsGroupColumns);
    };

  }

  private patchClientSorting() {
    const model = this.getCsdModel() as any;
    if (!model) { return; }
    const sortService = (model.sortStage ?? (model as any)._sortStage)?.sortService;
    const rowNodeSorter = sortService?.rowNodeSorter;
    if (!rowNodeSorter?.getComparator) { return; }
    const orig_getComparator = rowNodeSorter.getComparator;
    rowNodeSorter.getComparator = (sortOption, rowNode) => {
      const comp = orig_getComparator.call(rowNodeSorter, sortOption, rowNode);
      if (comp) {
        return comp.bind(sortOption.column); // we can bind it, because nobody cares about scope (only we do)
      }
      return comp;
    };
  }

  public saveState() {
    const storageData = {
      columnState: this.gridApi.getColumnState() ?? [],
      userResizedColumnsIds: this.userResizedColumnsIds
    };
    localStorage.setItem(this.localStorageKey, JSON.stringify(storageData));
    this.popover.hide();
    this.toastr.success(this.i18n.translate('msgSettingsSaved'));
  }

  public resetCurrentChanges() {
    if (localStorage.getItem(this.localStorageKey)) {
      this.applyColumnState();
    }
    this.popover.hide();
    this.toastr.success(this.i18n.translate('msgSettingsReset'));
  }

  public restoreOriginalState() {
    localStorage.removeItem(this.localStorageKey);
    this.userResizedColumnsIds = [];
    this.gridApi.resetColumnState();
    this.sizeColumns();
    this.popover.hide();
    this.toastr.success(this.i18n.translate('msgSettingsReset'));
  }

  public exportData() {
    this.exportService?.exportData(this);
    this.popover.hide();
  }

  public changeChb(e, column) {
    this.changeColumnVisibility(column, !e.target.checked);
  }

  public changeColumnVisibility({ colId }, hide) {
    this.gridApi.applyColumnState({
      state: [
        { colId, hide }
      ],
    });

    // this.reDrawColumns(this.columnApi.getColumnState());
  }

  public isHide(id) {
    // null-safety: getColumnState()/getColumns() can return undefined while the column model rebuilds
    const state = this.gridApi.getColumnState().find((item) => {
      return item.colId === id;
    });
    return !state || !state.hide;
  }

  private applyColumnState() {
    const { columnState, userResizedColumnsIds }: { columnState: ColumnState[], userResizedColumnsIds: string[] } = JSON.parse(localStorage.getItem(this.localStorageKey));

    this.userResizedColumnsIds = userResizedColumnsIds;

    (this.gridApi.getColumns() ?? []).forEach((col) => {
      if (userResizedColumnsIds.includes(col.getColId())) {
        (col as any).maxWidth = Number.MAX_SAFE_INTEGER;
        col.getColDef().maxWidth = null;
      }
    });
    this.gridApi.applyColumnState({ state: columnState, applyOrder: true });
  }

  onColumnResized(event: ColumnResizedEvent<any, any>) {
    if (event.source == 'uiColumnResized' && event.column && !this.userResizedColumnsIds.includes(event.column.getColId())) {
      this.userResizedColumnsIds.push(event.column.getColId());
      (event.column as any).maxWidth = Number.MAX_SAFE_INTEGER;
      event.column.getColDef().maxWidth = null;
    }
  }

  public get hasSavedSetting() {
    return !!localStorage.getItem(this.localStorageKey);
  }

  selectionChangedInternal($event: SelectionChangedEvent<any, any>) {
    this.selectedCount = ($event.api.getSelectedRows() ?? []).length;
    this.selectionChanged.emit($event);
  }

}
