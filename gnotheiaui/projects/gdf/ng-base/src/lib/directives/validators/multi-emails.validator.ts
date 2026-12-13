import { Directive, forwardRef, HostBinding, inject, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';
import { isString } from 'lodash-es';

const VALIDATOR: any = { provide: NG_VALIDATORS, useExisting: forwardRef(() => EmailMultiValidator), multi: true };
//const VALUE_ACCESSOR: any = { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => EmailMultiValidator), multi: true };

@Directive({
  selector: '[validEmailMulti]',
  providers: [VALIDATOR /*, VALUE_ACCESSOR*/],
  standalone: false
})
export class EmailMultiValidator implements Validator, OnChanges {

  private i18n = inject(TranslateService);

  @Input() validEmailMulti: string | false; // prefix to validate

  @HostBinding('attr.placeholder')
  @Input()
  placeholder = this.i18n.translate('emailMultiPlaceHolder');

  @Input() validDomains: string | string[];

  onValidationChange: () => void = null;

  registerOnValidatorChange?(fn: () => void): void {
    this.onValidationChange = fn;
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.onValidationChange?.();
  }

  public validate(control: AbstractControl): { [key: string]: any } {

    let value = control.value as string || '';
    if (this.validEmailMulti === false || !value) { return null; }
    value = value.trim();
    let message: string;

    const values = value.split(/[ ,]/).filter(Boolean);

    for (const email of values) {
      if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,6}$/.test(email)) {
        message = this.i18n.translate('validation_invalidEmail');
      }
      if (!message && this.validDomains) {
        const domains = isString(this.validDomains) ? [this.validDomains] : this.validDomains;
        if (!domains.some((d) => value.endsWith(d))) {
          message = this.i18n.translate('validation_invalidEmailDomain', domains.join(', '));
        }
      }

      if (message) {
        return { invalidEmail: { value: email, message } };
      }
    }

    return null;
  }

}
