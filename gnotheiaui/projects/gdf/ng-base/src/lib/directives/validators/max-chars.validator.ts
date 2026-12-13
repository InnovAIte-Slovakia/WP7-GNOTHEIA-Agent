import { Directive, forwardRef, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';

const VALIDATOR: any = { provide: NG_VALIDATORS, useExisting: forwardRef(() => MaxCharsValidator), multi: true };

@Directive({
  selector: '[maxChars]',
  providers: [VALIDATOR],
  standalone: false
})
export class MaxCharsValidator implements Validator, OnChanges {

  @Input() maxChars: number;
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
    if (!value || !this.maxChars) { return null; }
    const validLength = control.value.length <= this.maxChars;
    const validChars = new RegExp(`(.*[a-z0-9À-ž]){${this.maxChars}}`, 'i').test(control.value); // BL counts only apha numeric chars

    if (!validLength) {
      return {
        maxChars: { value: control.value, message: this.i18n.translate('validation_enterMaximumXChars', this.maxChars) }
      };
    } else if (this.alphaNumericCheck && validLength && !validChars) {
      return {
        maxChars: { value: control.value, message: this.i18n.translate('validation_enterMaximumXAlphaNumericalChars', this.maxChars) }
      };
    } else {
      return null;
    }
  }
}
