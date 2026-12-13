import { Directive, forwardRef, HostBinding, inject, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';

const VALIDATOR: any = { provide: NG_VALIDATORS, useExisting: forwardRef(() => MobileNumberMultiValidator), multi: true };
//const VALUE_ACCESSOR: any = { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => EmailMultiValidator), multi: true };

@Directive({
  selector: '[validMobileNumberMulti]',
  providers: [VALIDATOR /*, VALUE_ACCESSOR*/],
  standalone: false
})
export class MobileNumberMultiValidator implements Validator, OnChanges {

  private i18n = inject(TranslateService);

  @Input() validMobileNumberMulti: string | false; // prefix to validate

  @HostBinding('attr.placeholder') placeholder = this.i18n.translate('mobileNumberMultiPlaceHolder');

  onValidationChange: () => void = null;

  registerOnValidatorChange?(fn: () => void): void {
    this.onValidationChange = fn;
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.onValidationChange?.();
  }

  public validate(control: AbstractControl): { [key: string]: any } {

    let value = control.value as string || '';
    if (this.validMobileNumberMulti === false || !value) { return null; }
    value = value.trim();
    let message: string;

    const values = value.split(/[ ,]/).filter(Boolean);

    for (const mobileNr of values) {
      if (!/^\+421[1-9][0-9]{8}$/.test(mobileNr)) {
        message = this.i18n.translate('validation_invalidMobileNumber');
      }

      if (message) {
        return { invalidMobileNumber: { value: mobileNr, message } };
      }
    }

    return null;
  }

}
