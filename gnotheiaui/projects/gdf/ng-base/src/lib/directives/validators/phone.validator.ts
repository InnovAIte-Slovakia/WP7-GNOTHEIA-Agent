import { Directive, forwardRef, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';
import { PhoneService } from '../../services/phone.service';

const VALIDATOR: any = { provide: NG_VALIDATORS, useExisting: forwardRef(() => PhoneValidator), multi: true };

@Directive({
  selector: '[validPhone]',
  providers: [VALIDATOR],
  standalone: false
})
export class PhoneValidator implements Validator, OnChanges {

  @Input() validPhone: '' | boolean;

  constructor(private i18n: TranslateService, private phoneService: PhoneService) { }

  onValidationChange: () => void = null;

  registerOnValidatorChange?(fn: () => void): void {
    this.onValidationChange = fn;
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.onValidationChange?.();
  }

  public validate({ value }: AbstractControl): { [key: string]: any } {
    if (!value || this.validPhone === false) { return null; }
    return this.phoneService.isValid(value) ? null : { invalidPhone: { value, message: this.i18n.translate('validation_phoneNumber') } };
  }

}
