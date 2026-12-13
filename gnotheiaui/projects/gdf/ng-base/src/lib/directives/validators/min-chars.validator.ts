import { Directive, forwardRef, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';

const VALIDATOR: any = { provide: NG_VALIDATORS, useExisting: forwardRef(() => MinCharsValidator), multi: true };

@Directive({
  selector: '[minChars]',
  providers: [VALIDATOR],
  standalone: false
})
export class MinCharsValidator implements Validator, OnChanges {

  @Input() minChars: number;
  @Input() alphaNumericCheck: boolean = true;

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
    if (!value || !this.minChars) { return null; }
    const validLength = control.value.length >= this.minChars;
    const validChars = new RegExp(`(.*[a-z0-9À-ž]){${this.minChars}}`, 'i').test(control.value); // BL counts only apha numeric chars

    if (!validLength) {
      return {
        minChars: { value: control.value, message: this.i18n.translate('validation_enterAtLeastXChars', this.minChars) }
      };
    } else if (this.alphaNumericCheck && validLength && !validChars) {
      return {
        minChars: { value: control.value, message: this.i18n.translate('validation_enterAtLeastXAlphaNumericalChars', this.minChars) }
      };
    } else {
      return null;
    }
  }
}
