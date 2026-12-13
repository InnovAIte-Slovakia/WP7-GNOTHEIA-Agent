import { Directive, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';

const INTEGER_VALIDATOR: any = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => IntegerValidator),
  multi: true
};

@Directive({
  selector: '[validInteger]',
  providers: [INTEGER_VALIDATOR],
  standalone: false
})
export class IntegerValidator implements Validator {

  public validate(control: AbstractControl): { [key: string]: any } {
    const value = control.value;
    const valid = value == null || value === '' || /^[0-9]+$/.test(control.value);
    return valid ? null : { badInteger: { value: control.value } };
  }
}
