// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { ICellEditorAngularComp } from 'ag-grid-angular';
import { ICellEditorParams } from 'ag-grid-community';
import { AfterViewInit, Component, HostBinding, ViewChild, ViewContainerRef, ChangeDetectionStrategy } from '@angular/core';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'number-cell-editor',
  templateUrl: './number-cell-editor.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class NumberCellEditorComponent implements ICellEditorAngularComp, AfterViewInit {

  @HostBinding('class') hostClass = 'ag-cell-edit-wrapper';

  private params: ICellEditorParams;
  public value: number;

  public validNumberPlaces: number;

  @ViewChild('input', { read: ViewContainerRef })
  public input: ViewContainerRef;

  @ViewChild(NgModel)
  public model: NgModel;

  ngAfterViewInit() {
    setTimeout(() => this.input.element.nativeElement.focus());
  }

  agInit(params: ICellEditorParams & { validNumberPlaces?: number }): void {
    this.params = params;
    this.value = this.params.value;
    this.validNumberPlaces = params.validNumberPlaces;
  }

  getValue() {
    return this.value;
  }

  // Gets called once before editing starts, to give editor a chance to
  // cancel the editing before it even starts.
  isCancelBeforeStart() {
    return false;
  }

  // Gets called once when editing is finished (eg if Enter is pressed).
  // If you return true, then the result of the edit will be ignored.
  isCancelAfterEnd() {
    return this.model.invalid;
  }
}
