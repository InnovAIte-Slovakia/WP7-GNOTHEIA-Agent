import { Directive, Input, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator, Validators } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';


const EMAIL_VALIDATOR: any = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => EmailValidator),
  multi: true
};

@Directive({
  selector: '[validEmail]',
  providers: [EMAIL_VALIDATOR],
  standalone: false
})
export class EmailValidator implements Validator {

  @Input() validEmail: '' | boolean;

  constructor(private i18n: TranslateService) { }

  public validate(control: AbstractControl): { [key: string]: any } {
    const { value } = control;
    if (!value || this.validEmail === false) { return null; }

    const validationErrors = value && Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)(control);
    if (validationErrors && validationErrors.pattern) {
      validationErrors.pattern.message = this.i18n.translate('valiEmail');
    }
    return validationErrors;
  }
}
