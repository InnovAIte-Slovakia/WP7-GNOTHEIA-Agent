import { Directive, forwardRef, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator, ValidatorFn } from '@angular/forms';

function minimumValidator(minimum, isPercentControl: boolean): ValidatorFn {
  return (control: AbstractControl) => {
    return control.value != null && control.value < minimum ? { minimum: { minimum: isPercentControl ? (minimum * 100) : minimum } } : null;
  };
}

const MIN_VALIDATOR: any = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MinValidator),
  multi: true
};

@Directive({
  selector: '[validMin]',
  providers: [MIN_VALIDATOR],
  standalone: false
})
export class MinValidator implements Validator, OnInit, OnChanges {
  @Input() public validMin: number;
  @Input() public libPercentControl: any;

  private validator: ValidatorFn;
  private onChange: () => void;

  public ngOnInit() {
    this.validator = minimumValidator(this.validMin, ('libPercentControl' in this));
  }

  public ngOnChanges(changes: SimpleChanges) {
    for (const key in changes) {
      if (key === 'validMin') {
        this.validator = minimumValidator(changes[key].currentValue, ('libPercentControl' in this));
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
