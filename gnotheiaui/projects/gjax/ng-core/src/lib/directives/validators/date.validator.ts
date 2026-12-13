import { Directive, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';

const DATE_VALIDATOR: any = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => DateValidator),
  multi: true
};

@Directive({
  selector: '[validDate]',
  providers: [DATE_VALIDATOR],
  standalone: false
})
export class DateValidator implements Validator {

  public validate(control: AbstractControl): { [key: string]: any } {
    const value = control.value;
    const valid = !value || /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(control.value);
    return valid ? null : { badDate: { value: control.value } };

  }
}
