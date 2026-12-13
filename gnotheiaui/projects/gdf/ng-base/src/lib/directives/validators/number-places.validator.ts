import { Directive, forwardRef, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';

// Validate maximum number of decimal places in number input (ndad).
// Can be used as [validNumberPlaces]="false" to conditionally turn off
const VALIDATOR: any = { provide: NG_VALIDATORS, useExisting: forwardRef(() => ValidNumberPlacesValidator), multi: true };

@Directive({
  selector: '[validNumberPlaces]',
  providers: [VALIDATOR],
  standalone: false
})
export class ValidNumberPlacesValidator implements Validator, OnChanges {

  @Input() validNumberPlaces: false | number;
  @Input() public libPercentControl: any;

  constructor(private i18n: TranslateService) {
    //
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.onValidationChange?.();
  }

  onValidationChange: () => void = null;

  public validate(control: AbstractControl): { [key: string]: any } {
    let value = control.value;
    if (Number.isNaN(value) || value == null || value == '' || this.validNumberPlaces === false) { return null; } // false + ked nie je value a davam pozor na input pre 0

    value = parseFloat(value);
    const n = parseFloat(value.toFixed(this.validNumberPlaces));
    const valid = n === value;
    const isPercent: boolean = ('libPercentControl' in this);
    const validNumberPlaces = isPercent ? (this.validNumberPlaces - 2) : this.validNumberPlaces;
    return valid ? null :
      this.validNumberPlaces === 0 ? { validNumberPlaces: { value: control.value, message: this.i18n.translate('validation_invalidNumberZeroPlaces') } } :
        {
          validNumberPlaces: {
            value: control.value,
            message: this.i18n.translate('validation_invalidNumberPlaces', validNumberPlaces)
          }
        };
  }

}
