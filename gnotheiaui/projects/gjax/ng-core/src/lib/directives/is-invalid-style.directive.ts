import { Directive, HostBinding } from '@angular/core';
import { NgModel } from '@angular/forms';

/**
 * Directive for <input> element to ad is-invalid class (use with cusotm radio)
 */
@Directive({
  selector: '[isInvalidStyle]',
  standalone: false
})
export class IsInvalidStyleDirective {

  constructor(private model: NgModel) { }

  @HostBinding('class.is-invalid')
  get isInvalid() {
    return this.model.invalid && (this.model.formDirective.submitted || this.model.touched);
  }
}
