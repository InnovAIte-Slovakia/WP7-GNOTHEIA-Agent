import { Directive, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';

const DATE_YEAR_VALIDATOR: any = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => DateYearValidator),
  multi: true
};

@Directive({
  selector: '[validDateYear]',
  providers: [DATE_YEAR_VALIDATOR],
  standalone: false
})
export class DateYearValidator implements Validator {

  public validate(control: AbstractControl): { [key: string]: any } {
    const value = control.value;
    const valid = !value || /^[0-9]{4}$/.test(control.value);
    return valid ? null : { badDateYear: { value: control.value } };
  }
}
