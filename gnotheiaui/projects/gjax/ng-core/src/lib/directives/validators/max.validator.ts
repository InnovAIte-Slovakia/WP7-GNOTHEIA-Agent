import { Directive, forwardRef, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator, ValidatorFn } from '@angular/forms';

function maximumValidator(maximum, isPercentControl: boolean): ValidatorFn {
  return (control: AbstractControl) => {
    return control.value != null && control.value > maximum ? { maximum: { maximum: isPercentControl ? (maximum * 100) : maximum } } : null;
  };
}

const MAX_VALIDATOR: any = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MaxValidator),
  multi: true
};

@Directive({
  selector: '[validMax]',
  providers: [MAX_VALIDATOR],
  standalone: false
})
export class MaxValidator implements Validator, OnInit, OnChanges {
  @Input() public validMax: number;
  @Input() public libPercentControl: any;

  private validator: ValidatorFn;
  private onChange: () => void;

  public ngOnInit() {
    this.validator = maximumValidator(this.validMax, ('libPercentControl' in this));
  }

  public ngOnChanges(changes: SimpleChanges) {
    for (const key in changes) {
      if (key === 'validMax') {
        this.validator = maximumValidator(changes[key].currentValue, ('libPercentControl' in this));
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
