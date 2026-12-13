import { Directive, Input, OnChanges, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';

const REQUIRED_TRUE_VALIDATOR: any = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => RequiredTrueValidator),
  multi: true
};

@Directive({
  selector: '[requiredTrue]',
  providers: [REQUIRED_TRUE_VALIDATOR],
  standalone: false
})
export class RequiredTrueValidator implements Validator, OnChanges {

  private _onChange: () => void;

  @Input() requiredTrue: boolean | '';

  public registerOnValidatorChange(fn: () => void): void { this._onChange = fn; }
  ngOnChanges() { this._onChange?.(); } // AR: this should be probably in every validator that has @input

  public validate(control: AbstractControl): { [key: string]: any } {
    if (this.requiredTrue === false) { return null; }
    const valid = control.value === true;
    return valid ? null : { requiredTrue: { value: control.value } };
  }
}
