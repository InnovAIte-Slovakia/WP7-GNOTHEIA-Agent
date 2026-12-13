// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Observable } from 'rxjs';

interface Params extends ICellRendererParams {
  title?: string;
  clicked?: (data, params) => any;
  icon?: string;
  btnClass?: string;
  disabledFn?: (params) => any;
  disabledFnAsync?: (params) => Promise<any> | Observable<any>;
  hiddenFn?: (params) => any;
  hiddenFnAsync?: (params) => Promise<any> | Observable<any>;
}

@Component({
  selector: 'cell-button-renderer',
  templateUrl: './cell-button.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class CellButtonRendererComponent implements ICellRendererAngularComp {

  refresh(params: ICellRendererParams<any, any>): boolean {
    return false;
  }
  public params: Params;

  agInit(params: any): void {
    this.params = params;
  }

  handleClickEvent($event: Event) {
    $event.preventDefault();
    $event.stopPropagation();
    this.params.clicked(this.params.data, this.params);
  }

}
