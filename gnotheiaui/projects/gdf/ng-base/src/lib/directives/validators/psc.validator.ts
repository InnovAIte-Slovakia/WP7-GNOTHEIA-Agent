import { Directive, forwardRef, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';

const VALIDATOR: any = { provide: NG_VALIDATORS, useExisting: forwardRef(() => PscValidator), multi: true };

@Directive({
  selector: '[validPsc]',
  providers: [VALIDATOR],
  standalone: false
})
export class PscValidator implements Validator, OnChanges {

  @Input() validPsc: '' | boolean;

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
    if (!value || this.validPsc === false) { return null; }
    const valid = /^[0-9]{5}$/.test(control.value);
    return valid ? null : { invalidPsc: { value: control.value, message: this.i18n.translate('validation_invalidPsc') } };
  }
}
