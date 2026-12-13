import { Directive, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';

const YEAR_VALIDATOR: any = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => YearValidator),
  multi: true
};

@Directive({
  selector: '[validYear]',
  providers: [YEAR_VALIDATOR],
  standalone: false
})
export class YearValidator implements Validator {

  public validate(control: AbstractControl): { [key: string]: any } {
    const value = control.value;
    const valid = !value || /^[0-9]{4}$/.test(control.value);
    return valid ? null : { badYear: { value: control.value } };

  }
}
