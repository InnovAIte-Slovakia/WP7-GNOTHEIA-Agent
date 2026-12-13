// intented to be used with dateControl
import { Directive, forwardRef, inject, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator, ValidatorFn } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';

import dayjs from 'dayjs';
const DATE_FORMAT_ISO = 'YYYY-MM-DD';
const DATETIME_FORMAT_ISO = 'YYYY-MM-DD[T]HH:mm:ss';

const MAX_DATE_VALIDATOR: any = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MaxDateValidator),
  multi: true
};

@Directive({
  selector: '[dateControl][maxDate], [dateTimeControl][maxDate]',
  providers: [MAX_DATE_VALIDATOR],
  standalone: false
})
export class MaxDateValidator implements Validator, OnChanges {

  @Input() public maxDate: any;
  @Input() dateTimeControl: string; // to detect which control is used

  i18n = inject(TranslateService);

  get isDateTime() {
    return this.dateTimeControl != null;
  }

  get format() {
    return this.isDateTime ? DATETIME_FORMAT_ISO : DATE_FORMAT_ISO;
  }

  private validator: ValidatorFn;
  private onChange: () => void;

  private maximumValidator(maximum): ValidatorFn {
    const djs: dayjs.Dayjs = dayjs(maximum);
    if (!maximum || !djs.isValid()) { return () => null; }
    maximum = djs.format(this.format); // normalize
    return ({ value }: AbstractControl) => {
      return value != null && value !== '' && value > maximum
        ? { maximum: { maximum: this.i18n.format(dayjs(maximum, this.format), this.isDateTime ? 'dateTime' : 'date') } }
        : null;
    };
  }

  public ngOnChanges(changes: SimpleChanges) {
    for (const key in changes) {
      if (key === 'maxDate') {
        const newValue = changes[key].currentValue;
        const normalizedValue = newValue instanceof Date ? dayjs(newValue).format(this.format) : newValue;
        this.validator = this.maximumValidator(normalizedValue);
        if (this.onChange) {
          this.onChange();
        }
      }
    }
  }

  public validate(c: AbstractControl): { [key: string]: any } {
    return this.validator(c);
  }

  public registerOnValidatorChange(fn: () => void): void {
    this.onChange = fn;
  }
}
