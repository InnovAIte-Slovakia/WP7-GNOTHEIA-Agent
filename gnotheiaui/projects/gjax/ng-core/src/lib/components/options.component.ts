import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: '[g-options]',
  templateUrl: './options.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class OptionsComponent {

  public _itemAsValue = false;
  public _itemAsLabel = false;
  public _noEmptyOption = false;

  @Input() public options: any[];

  @Input() public valueAttr = 'code';
  @Input() public labelAttr = 'name';

  @Input() public valueFunc: (item: any) => string;
  @Input() public labelFunc: (item: any) => string;

  @Input() public set itemAsValue(value) { this._itemAsValue = boolAttr(value); }
  @Input() public set itemAsLabel(value) { this._itemAsLabel = boolAttr(value); }

  @Input() public set noEmptyOption(value) { this._noEmptyOption = boolAttr(value); }

  public getLabel(item) {
    if (this._itemAsLabel) { return item; }
    if (this.labelFunc) { return this.labelFunc(item); }
    return item[this.labelAttr];
  }

  public getValue(item) {
    if (this._itemAsValue) { return item; }
    if (this.valueFunc) { return this.valueFunc(item); }
    return item[this.valueAttr];
  }

  public trackOption(idx, option) {
    return this.getValue(option);
  }
}

function boolAttr(value: string | boolean): boolean {
  return value === true || value === 'true' || value === '';
}
