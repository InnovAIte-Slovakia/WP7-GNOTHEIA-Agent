import { Directive, forwardRef, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { NgSelectComponent } from '@ng-select/ng-select';

const ITEM_VALIDATOR: any = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => ItemValidator),
  multi: true
};

@Directive({
  selector: '[validItem]',
  providers: [ITEM_VALIDATOR],
  standalone: false
})
export class ItemValidator implements Validator {

  @Input() set items(items) {
    this._onChange && this._onChange();
  }

  private _onChange: () => void;

  constructor(private select: NgSelectComponent) { }

  public validate({ value }: AbstractControl): { [key: string]: any } {
    const valid = !value || !!this.select.items().find((item) => item[this.select.bindValue()] === value);
    return valid ? null : { invalidItem: { value } };
  }

  public registerOnValidatorChange(fn: () => void): void { this._onChange = fn; }
}
