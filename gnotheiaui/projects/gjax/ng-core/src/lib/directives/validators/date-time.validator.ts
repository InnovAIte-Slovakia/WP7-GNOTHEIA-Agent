import { Directive, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';

const DATETIME_VALIDATOR: any = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => DateTimeValidator),
  multi: true
};

@Directive({
  selector: '[validDateTime]',
  providers: [DATETIME_VALIDATOR],
  standalone: false
})
export class DateTimeValidator implements Validator {

  public validate(control: AbstractControl): { [key: string]: any } {
    const value = control.value;
    const valid = !value || /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2}(?:\.\d*)?)((-(\d{2}):(\d{2})|Z)?)$/.test(control.value);
    return valid ? null : { badDateTime: { value: control.value } };
  }
}
