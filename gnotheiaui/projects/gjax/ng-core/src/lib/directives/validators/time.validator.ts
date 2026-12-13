import { Directive, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';

const TIME_VALIDATOR: any = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => TimeValidator),
  multi: true
};

@Directive({
  selector: '[validTime]',
  providers: [TIME_VALIDATOR],
  standalone: false
})
export class TimeValidator implements Validator {

  public validate(control: AbstractControl): { [key: string]: any } {
    const value = control.value;
    const valid = !value || /^(\d{2}):(\d{2})(?:(?=:\d):)?(\d{2}(?:\.\d*)?)?((-(\d{2}):(\d{2})|Z)?)$/.test(control.value);
    return valid ? null : { badTime: { value: control.value } };
  }
}
