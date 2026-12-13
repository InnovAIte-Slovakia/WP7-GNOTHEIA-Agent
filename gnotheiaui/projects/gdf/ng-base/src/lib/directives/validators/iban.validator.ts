import { Directive, forwardRef, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';
import * as iban from 'ibantools';
const VALIDATOR: any = { provide: NG_VALIDATORS, useExisting: forwardRef(() => IbanValidator), multi: true };

@Directive({
  selector: '[validIban]',
  providers: [VALIDATOR],
  standalone: false
})
export class IbanValidator implements Validator, OnChanges {

  @Input() validIban: '' | boolean;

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

    if (!value) return null;

    return iban.isValidIBAN(value) ? null : { invalidIban: { value: control.value, message: this.i18n.translate('validation_invalidIban') } };
  }


}
