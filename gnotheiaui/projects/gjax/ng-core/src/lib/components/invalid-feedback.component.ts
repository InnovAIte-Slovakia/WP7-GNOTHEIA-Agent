
import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { NgForm, NgModel } from '@angular/forms';
import { ValidationService } from '../services';

@Component({
  selector: 'invalid-feedback',
  templateUrl: './invalid-feedback.component.html',
  providers: [
    ValidationService
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class InvalidFeedbackComponent {

  @Input()
  public customMessage: string;

  @Input()
  public isValid: boolean;

  @Input()
  public models: NgModel[];

  constructor(private validationService: ValidationService) { }

  private isValidInternal() {
    if (!this.models) { return true; } // if models are not provided yet, consider as valid
    return this.isValid != null ? this.isValid : this.models.every((m) => !m.disabled && m.valid);
  }

  public get show() {
    const form: NgForm = this.models && this.models[0] && this.models[0].formDirective;
    return !this.isValidInternal() && (form && form.submitted || this.models.some((m) => m.touched));
  }

  public get message() {
    if (this.customMessage) {
      return this.customMessage;
    }
    const firstInvaldControl = this.models.find((m) => !m.disabled && !m.valid);
    if (firstInvaldControl) {
      const messages = Object.entries(firstInvaldControl.errors).reduce((arr: string[], [prop, val]) => {
        arr.push(this.validationService.getValidatorErrorMessage(prop, val));
        return arr;
      }, []);

      return messages[0]; // we display only first (if it exists)
    }
  }

}
