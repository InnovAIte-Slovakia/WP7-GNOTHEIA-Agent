import { AfterContentInit, ContentChild, Directive, inject } from '@angular/core';
import { NgModel } from '@angular/forms';
import { FieldComponent } from '../components/field.component';

// AR: field displays error when control is touched
// but in angular, it is not possible to listen for touched change, so use this hack to check it

@Directive({
  selector: 'field',
  standalone: false
})
export class FieldControlPatchDirective implements AfterContentInit {

  private field = inject(FieldComponent);

  @ContentChild(NgModel, { static: true })
  private model: NgModel;

  public ngAfterContentInit() { // AR: mozno aj pre dirty?

    const markAsTouched = this.model.control.markAsTouched;
    const markAsUntouched = this.model.control.markAsUntouched;
    const markAllAsTouched = this.model.control.markAllAsTouched;

    const { field } = this;
    this.model.control.markAsTouched = function (...args) {
      markAsTouched.apply(this, args);
      field.cd.markForCheck();
    };

    this.model.control.markAsUntouched = function (...args) {
      markAsUntouched.apply(this, args);
      field.cd.markForCheck();
    };

    this.model.control.markAllAsTouched = function (...args) {
      markAllAsTouched.apply(this, args);
      field.cd.markForCheck();
    };


  }


}
