// intented to be used with dateControl
import { Directive, forwardRef, inject, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator, ValidatorFn } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';
import dayjs from 'dayjs';

const MIN_DATE_VALIDATOR: any = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MinDateValidator),
  multi: true
};

const DATE_FORMAT_ISO = 'YYYY-MM-DD';
const DATETIME_FORMAT_ISO = 'YYYY-MM-DD[T]HH:mm:ss';

// deprecated, but for backward compatibility
export function minDateValidatorFn(minimum: string | Date | dayjs.Dayjs | null): ValidatorFn {
  const djs: dayjs.Dayjs = dayjs(minimum);
  if (!minimum || !djs.isValid()) { return () => null; }
  minimum = djs.format(DATE_FORMAT_ISO); // normalize
  return ({ value }: AbstractControl) => {
    return value != null && value !== '' && value < minimum ? { minimum: { minimum } } : null;
  };
}

@Directive({
  selector: '[dateControl][minDate], [dateTimeControl][minDate]',
  providers: [MIN_DATE_VALIDATOR],
  standalone: false
})
export class MinDateValidator implements Validator, OnChanges {

  @Input() dateTimeControl: string; // to detect which control is used
  // AR: sice povolujem rozne typy, ale zaroven je to ten isty atribut ako ma datepicker a ten povoluje len Date (ale for future use)
  @Input() public minDate: string | Date | dayjs.Dayjs | null;

  i18n = inject(TranslateService);

  get isDateTime() {
    return this.dateTimeControl != null;
  }

  get format() {
    return this.isDateTime ? DATETIME_FORMAT_ISO : DATE_FORMAT_ISO;
  }

  private validator: ValidatorFn;
  private onChange: () => void;

  public ngOnChanges(changes: SimpleChanges) {
    if ('minDate' in changes) {
      this.validator = this.minDateValidatorFn(this.minDate);
      if (this.onChange) {
        this.onChange();
      }
    }
  }

  public validate(c: AbstractControl): { [key: string]: any } {
    return this.validator(c);
  }

  public registerOnValidatorChange(fn: () => void): void {
    this.onChange = fn;
  }

  private minDateValidatorFn(minimum: string | Date | dayjs.Dayjs | null): ValidatorFn {
    const djs: dayjs.Dayjs = dayjs(minimum);
    if (!minimum || !djs.isValid()) { return () => null; }
    minimum = djs.format(this.format); // normalize
    return ({ value }: AbstractControl) => {
      return value != null && value !== '' && value < minimum
        ? { minimum: { minimum: this.i18n.format(dayjs(minimum, this.format), this.isDateTime ? 'dateTime' : 'date') } }
        : null;
    };
  }
}
