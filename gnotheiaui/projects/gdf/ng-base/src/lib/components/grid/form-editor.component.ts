// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
// canonical ngx-bootstrap import)
import { ICellRendererParams, RowDoubleClickedEvent, RowSelectedEvent } from 'ag-grid-community';
import {
  AfterContentInit, AfterViewChecked, AfterViewInit, ChangeDetectionStrategy,
  Component, ContentChild, ContentChildren, ElementRef, EventEmitter, HostBinding, Inject, InjectionToken, Input, OnChanges,
  Optional, Output, QueryList, Renderer2, SimpleChanges, ViewChild, inject
} from '@angular/core';
import { NgForm } from '@angular/forms';
import { CellButtonRendererComponent } from '@app/common/components/grid/cell-button.component';
import { CELL_BTN_WIDTH } from '@app/common/util/consts';
import { FormValueDirective, IFormValueChange, setImmutable } from '@gjax/ng-core';
import { TranslateService } from '@gjax/ng-translate';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { cloneDeep } from 'lodash-es';
import { firstValueFrom } from 'rxjs';
import { ErrorService } from '../../services/error.service';
import { ModalService } from '../../services/modal.service';
import { FormEditorState } from '../../store/interfaces';
import { AgGridComponent, ColDefExtended, Columns } from './ag-grid.component';

export function formEditorStateFactory(state?: Partial<FormEditorState>): FormEditorState {
  return { mode: 'closed', formValue: {}, ...(state || {}) };
}

export interface ISaveRecordEvent {
  record: any;
  update?: boolean;
  rowIndex?: number;
  recordOrig?: any;
}


export interface IDeleteRecordEvent {
  record: any;
  rowIndex: number;
  recordOrig: any;
}

export interface IFormEditorConfig { // more props can be added as needed
  editButtonColumns?: boolean;
  disableMetaDeleted?: boolean;
  addIcon?: string;
}
export const FORM_EDITOR_CONFIG = new InjectionToken<IFormEditorConfig>('FORM_EDITOR_CONFIG');

@UntilDestroy()
@Component({
  selector: 'form-editor',
  styleUrls: ['./form-editor.component.scss'],
  templateUrl: './form-editor.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class FormEditorComponent implements AfterContentInit, AfterViewInit, AfterViewChecked, OnChanges {

  /** Active operations are disabled */
  @Input() public disabled = false;

  // manipulation access
  /** allowDelete && allowDeleteByRowData can be combined, if any is FALSE, delete will be disabled*/
  @Input() public allowEdit: boolean = true;
  @Input() public allowEditByRowData: (data) => boolean;
  @Input() public allowNewRecord: boolean = true;
  /** allowDelete && allowDeleteByRowData can be combined, if any is FALSE, delete will be disabled*/
  @Input() public allowDelete: boolean = true;
  @Input() public allowDeleteByRowData: (data) => boolean;
  @Input() public allowDetail: boolean = true;
  @Input() public noDeleteConfirm = false;
  @Input() public submitDisabled = false;
  @Input() public recordTitle = 'record';
  @Input() public recordTitle2: string; // AR: pre vysklonovany tvar, napr.: Pridat 'osobu'
  @Input() public recordCase: 'lower' | 'upper' | 'none' | null = 'lower';
  @Input() public customValidation: () => boolean | Promise<boolean>;
  @Input() public detailTransform: (data) => any | Promise<any>;
  @Input() public newItemFn: () => any;
  @Input() public onFormValueUpdate: (formValue: any, change: IFormValueChange) => any;
  @Input() public editButtonColumns = false;
  @Input() public disableMetaDeleted = false;
  @Input() public onAddNewRow: () => boolean | void;
  @Input() public forceUpdateLabelForButton = false;

  @Input() public addIcon: string = 'add_circle';

  // labels
  @Input() public addLabel: string = 'add';
  @Input() public editLabel: string = 'edit';
  @Input() public deleteLabel: string = 'delete';
  @Input() public closeDetailLabel: string = 'closeDetail';
  @Input() public updateLabel: string = 'update';
  @Input() public cancelEditAddLabel: string = 'cancelEditAdd';

  @Input() public state: FormEditorState = formEditorStateFactory(); // preset default

  /** If true, loading will be displayed, mode will not be changed form edit/create, we expect to change it on data change */
  @Input() public asyncSubmit = false;

  @ViewChild('editWrapper') editWrapper: ElementRef<HTMLDivElement>;
  @ViewChild('newRecordsWrapper') newRecordsWrapper: ElementRef<HTMLDivElement>;

  @Output() public saveRecord = new EventEmitter<ISaveRecordEvent>();
  @Output() public deleteRecord = new EventEmitter<IDeleteRecordEvent>();
  @Output() public stateChange = new EventEmitter<FormEditorState>();

  @HostBinding('class.allow-new-record')
  get allowNewRecordClass() {
    return this.allowNewRecord && !this.disabled;
  }

  @ContentChild(NgForm) public form: NgForm;
  @ContentChild(FormValueDirective) public formValueDirective: FormValueDirective;
  @ContentChild(AgGridComponent) grid: AgGridComponent;
  @ContentChild(AgGridComponent, { read: ElementRef }) gridNode: ElementRef<HTMLElement>;

  @ContentChild(NgForm, { read: ElementRef, static: true })
  private formElementRef: ElementRef;

  @ContentChildren(FormEditorComponent, { descendants: true }) public nestedEditors: QueryList<FormEditorComponent>;

  private _scrollAfterViewChecked = false;

  private modal = inject(ModalService);
  private renderer = inject(Renderer2);
  private errSvc = inject(ErrorService);
  private i18n = inject(TranslateService);

  constructor(@Optional() @Inject(FORM_EDITOR_CONFIG) config: IFormEditorConfig) {
    if (config) {
      Object.assign(this, config);
    }
  }

  ngAfterContentInit(): void {
    this.formValueDirective.formValueChange
      .pipe(untilDestroyed(this))
      .subscribe((evt) => this.formValueChange(evt));

    this.grid.rowSelected
      .pipe(untilDestroyed(this))
      .subscribe((evt) => this.rowSelected(evt));

    this.grid.rowDoubleClicked
      .pipe(untilDestroyed(this))
      .subscribe((evt) => this.rowDoubleClicked(evt));

    if (this.editButtonColumns) {
      this.grid.setColumns(this.grid.columns.concat(this.createEditBtnCols()));
      if (this.grid.gridApi) {
        this.grid.gridApi.setGridOption('suppressRowClickSelection', true);
      } else {
        this.grid.gridOptions.suppressRowClickSelection = true;
      }
    }
  }

  private createEditBtnCols() {
    const editBtnCols: Columns = [
      this.col('btnDetail', 'read_more', 'showDetail', (data, { node: { rowIndex } }) => this.colBtnDetailClick(data, rowIndex), false, false),
      this.col('btnEdit', 'edit', 'edit', (data, { node: { rowIndex } }) => this.colBtnEditClick(data, rowIndex), true, false),
      this.col('btnDelete', 'delete', 'delete', (data, { node: { rowIndex } }) => this.colBtnDeleteClick(data, rowIndex), false, true),
    ];
    return editBtnCols;
  }

  private col(colId, icon, titleCode, clickFn: (data, p: ICellRendererParams) => void, isEdit: boolean, isDelete: boolean): ColDefExtended<any> {
    const defColProps: ColDefExtended<any> = {
      cellRenderer: CellButtonRendererComponent,
      lockVisible: true,
      minWidth: CELL_BTN_WIDTH,
      maxWidth: CELL_BTN_WIDTH,
      lockPosition: 'right',
      cellClass: 'cell-btn',
      pinned: 'right'
    };
    return {
      ...defColProps,
      colId,
      cellRendererParams: {
        clicked: clickFn,
        icon,
        title: this.i18n.translate(titleCode),
        disabledFn: ({ data }) => {
          const disabled = this.disabled || this.submitDisabled || this.state.mode == 'new' || this.state.mode == 'edit'
            || (isDelete && !this.allowDelete)
            || (isDelete && this.allowDeleteByRowData && !this.allowDeleteByRowData(data))
            || (isDelete && this.disableMetaDeleted && data._meta?.deleted)
            || (isEdit && !this.allowEdit)
            || (isEdit && this.allowEditByRowData && !this.allowEditByRowData(data))
            || (isEdit && this.disableMetaDeleted && data._meta?.deleted);
          return disabled;
        }
      }
    };
  }

  private colBtnDetailClick(data, rowIndex) {
    this.grid.gridApi.getDisplayedRowAtIndex(rowIndex).setSelected(true);
    this.showDetail(data, rowIndex);
  }

  private async colBtnEditClick(data, rowIndex) {
    if (this.state.selectedRowIndex != rowIndex || this.mode == 'closed') {
      await this.showDetail(data, rowIndex, true);
    } else {
      this.edit();
    }
  }

  private async colBtnDeleteClick(data, rowIndex) {
    this.deleteRow(false, data, rowIndex);
  }

  ngAfterViewInit(): void {
    // place new button between grid and pager, this is a bit hacky
    this.renderer.insertBefore(this.grid.afterGridPlaceHolder.nativeElement.parentNode,
      this.newRecordsWrapper.nativeElement, this.grid.afterGridPlaceHolder.nativeElement);
  }

  private updateState(newState: Partial<FormEditorState>) {
    if ('mode' in newState && newState.mode != this.state.mode) {
      newState = { ...newState, readOnly: (newState.mode == 'detail'), isEditing: (newState.mode == 'edit' || newState.mode == 'new') };
    }

    this.stateChange.emit({ ...this.state, ...newState }); // AR: spolahnem sa na to ze state pride v inpute, alebo si ho aj sam setnem? zatial spolieham
  }

  get mode() { return this.state.mode; }

  private async rowSelected({ node, rowIndex, data }: RowSelectedEvent) {
    if (!node.isSelected() || !this.allowDetail || this.editButtonColumns) {
      return;
    }
    await this.showDetail(data, rowIndex);
  }

  private async rowDoubleClicked({ rowIndex, data, event, node }: RowDoubleClickedEvent) {
    if (this.disabled || this.submitDisabled || this.state.mode == 'new' || this.state.mode == 'edit'
      || !this.allowEdit || (this.allowEditByRowData ? !this.allowEditByRowData(data) : false)) {
      return;
    }

    // focus edit button; otherwise doubleckic has different scroll behaviour than icon click (scrolls to bottom)
    this.gridNode.nativeElement.querySelector<HTMLButtonElement>(`[row-index="${node.rowIndex}"] div[col-id="btnEdit"] button`)?.focus();
    this.colBtnEditClick(data, rowIndex);
  }

  private async showDetail(data, rowIndex, showInEditMode?: boolean) {
    this.closeNestedEditors();

    try {
      data = this.detailTransform ? await Promise.resolve(this.detailTransform(data)) : data;
    } catch (e) { this.errSvc.onError(e as Error); }

    if (this.mode == 'edit' || this.mode == 'new') { // ak editujem, ignoruj zmenu slelection (a aj vrat na povodny item)
      if (this.state.selectedRowIndex >= 0 && this.state.selectedRowIndex != rowIndex) {
        this.grid.gridApi.getDisplayedRowAtIndex(this.state.selectedRowIndex).setSelected(true);
      }
      return;
    }

    this.mode == 'closed' && this.scroll();
    this.updateState({ mode: showInEditMode ? 'edit' : 'detail', formValue: data, formOrig: data, selectedRowIndex: rowIndex });
  }

  private focusFirstInvalidField() {
    const invalidElements = [...this.formElementRef.nativeElement.querySelectorAll('.ng-invalid')];
    let element = invalidElements.find((fcn) => !fcn.isDisabled);
    if (!element) {
      return;
    }

    if (element.tagName === 'NG-SELECT') {
      element = element.querySelector('.ng-input > input');
    }

    if (element) {
      element.focus();
    }
  }

  public async onSubmit() {
    if (!this.form.valid) {
      this.form.control.markAllAsTouched();
      this.focusFirstInvalidField();
      return;
    }

    try {
      if (this.customValidation && (!await Promise.resolve(this.customValidation()))) {
        return;
      }
    } catch (err) {
      this.errSvc.onError(err as Error);
      return;
    }

    const o: ISaveRecordEvent = {
      record: cloneDeep(this.state.formValue),
    };

    if (this.mode === 'edit') {
      o.update = true;
      o.rowIndex = this.state.selectedRowIndex;
      o.recordOrig = this.state.formOrig;
    }

    this.saveRecord.emit(o);
    this.closeNestedEditors();
    if (this.asyncSubmit) {
      return;
    }
    // this.mode = this.mode == 'new' ? 'closed' : 'detail';
    // AR: davam zatial globalne takto, lebo kvoli efektivite negetujeme pri REST gride updatnuty zanam, tak to closnem
    // aby user musel pred novym updatom prebrat novy item z gridu (mozme to neskor zefektivnit)
    // this.updateState({ mode: 'closed' });
    // AR: zas skusam ze to bude
    const mode = this.mode == 'new' ? 'closed' : this.editButtonColumns ? 'closed' : 'detail';
    const patch: Partial<FormEditorState<any>> = { mode };
    if (mode == 'detail') {
      patch.formOrig = o.record;
    }
    this.updateState(patch);
  }

  private closeNestedEditors() {
    // PM: clear all nested editors
    // problem in nested editors, previous value is stored
    this.nestedEditors.toArray()
      .forEach((e) => e.updateState({
        mode: 'closed',
        formValue: {},
        formOrig: null,
        selectedRowIndex: -1
      }));
  }

  public async deleteRow(useState = true, record?, rowIndex?) {

    const doDelete = await firstValueFrom(this.modal.question('confirmRecordDelete', true));
    if (!doDelete) { return; }

    if (useState) {
      this.deleteRecord.emit({
        record: this.state.formValue,
        rowIndex: this.state.selectedRowIndex,
        recordOrig: this.state.formOrig
      });
    } else {
      this.deleteRecord.emit({ record, rowIndex, recordOrig: record });
    }

    this.clearSelection();

    this.updateState({
      mode: 'closed',
      formValue: {},
      formOrig: null,
      selectedRowIndex: -1
    });
  }

  public addNewRow() {
    const returnEarly = this.onAddNewRow?.();

    if (returnEarly) {
      return;
    }

    this.updateState({
      mode: 'new',
      formValue: this.newItemFn ? this.newItemFn() : {},
      formOrig: null,
      selectedRowIndex: -1
    });

    this.clearSelection();
    this.scroll();

    this.form.control.reset();
    this.form.control.markAsPristine();
    this.form.control.markAsUntouched();
  }

  private scroll() {
    this._scrollAfterViewChecked = true;
  }

  ngAfterViewChecked(): void {
    // execute scroll here, so form content is rendered
    if (this._scrollAfterViewChecked) {
      setTimeout(() => {
        this.editWrapper?.nativeElement?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        this._scrollAfterViewChecked = false;
      }, 100);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.editButtonColumns
      && ('disabled' in changes
        || 'submitDisabled' in changes
        || 'allowEdit' in changes
        || 'allowDelete' in changes
        || ('state' in changes && changes.state.previousValue?.mode != changes.state.currentValue?.mode))) {
      this.grid?.gridApi?.refreshCells();
    }
  }

  public edit() {
    this.updateState({ mode: 'edit' });
  }

  public closeDetail() {
    this.clearSelection();
    this.updateState({ mode: 'closed' });
  }

  private clearSelection() {
    this.closeNestedEditors();
    if (this.grid.gridApi?.getSelectedRows().length) {
      this.grid.gridApi.deselectAll();
    }
  }

  public cancelEditAdd() {
    this.closeNestedEditors();
    this.updateState(this.mode == 'new' ? { mode: 'closed' } : { mode: this.editButtonColumns ? 'closed' : 'detail', formValue: this.state.formOrig });
  }

  public asyncEditingDone() {
    // this.mode = this.mode == 'new' ? 'closed' : 'detail';
    // AR: davam zatial globalne takto, lebo kvoli efektivite negetujeme pri REST gride updatnuty zanam, tak to closnem
    // aby user musel pred novym updatom prebrat novy item z gridu (mozme to neskor zefektivnit)
    this.updateState({ mode: 'closed' });
  }

  public formValueChange(change) {
    const emptyStringAsNull = true;
    let formValue = Object.entries({
      ...change.newValues
    }).reduce((_state, [key, val]) => setImmutable(_state, key, val === '' && emptyStringAsNull ? null : val), this.state.formValue);

    if (this.onFormValueUpdate) {
      formValue = this.onFormValueUpdate(formValue, change);
    }

    this.updateState({ formValue });
  }

  public readdCols() {
    if (!this.editButtonColumns) { return; }
    this.grid.setColumns(this.grid.columns.concat(this.createEditBtnCols()));
    this.grid.cd.markForCheck();
  }
}
