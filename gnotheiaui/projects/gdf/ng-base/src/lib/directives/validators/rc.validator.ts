import { Directive, forwardRef, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';

const VALIDATOR: any = { provide: NG_VALIDATORS, useExisting: forwardRef(() => RcValidator), multi: true };

@Directive({
  selector: '[validRc]',
  providers: [VALIDATOR],
  standalone: false
})
export class RcValidator implements Validator, OnChanges {

  @Input() validRc: '' | boolean;
  @Input() allowLength9 = true;

  constructor(private i18n: TranslateService) { }

  onValidationChange: () => void = null;

  registerOnValidatorChange?(fn: () => void): void {
    this.onValidationChange = fn;
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.onValidationChange?.();
  }

  public validate(control: AbstractControl): { [key: string]: any } {
    const value = control.value;
    if (!value || this.validRc === false) { return null; }
    let valid = false;
    if (this.allowLength9 && value && /^\d{6}\/?\d{3}$/.test(value)) {
      valid = true;
    } else if (value && /^\d{6}\/?\d{4}$/.test(value)) {
      if (parseInt(value.replace('/', ''), 10) % 11 == 0) {
        valid = true;
      }
    }
    return valid ? null : { invalidRc: { value: control.value, message: this.i18n.translate('validation_invalidRc') } };
  }
}
