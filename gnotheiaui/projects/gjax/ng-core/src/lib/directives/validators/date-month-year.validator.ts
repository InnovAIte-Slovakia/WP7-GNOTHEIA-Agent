import { Directive, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';

const DATE_MONTH_YEAR_VALIDATOR: any = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => DateMonthYearValidator),
  multi: true
};

@Directive({
  selector: '[validDateMonthYear]',
  providers: [DATE_MONTH_YEAR_VALIDATOR],
  standalone: false
})
export class DateMonthYearValidator implements Validator {

  public validate(control: AbstractControl): { [key: string]: any } {
    const value = control.value;
    const valid = !value || /^[0-9]{4}-[0-9]{2}-01$/.test(control.value);
    return valid ? null : { badDateMonthYear: { value: control.value } };
  }
}
