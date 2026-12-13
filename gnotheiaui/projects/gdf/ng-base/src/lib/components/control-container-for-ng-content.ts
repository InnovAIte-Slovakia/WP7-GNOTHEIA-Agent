import { Component, Inject, InjectionToken, ChangeDetectionStrategy } from '@angular/core';
import { ControlContainer, NgForm } from '@angular/forms';

export interface FormProvider {
  form: NgForm;
}

export const FORM_PROVIDER = new InjectionToken<FormProvider>('form-provider');

@Component({
  selector: 'control-container-for-ng-content',
  template: '<ng-content></ng-content>',
  providers: [
    {
      provide: ControlContainer,
      useFactory: (controlContainerForNgContent: ControlContainerForNgContent) => (controlContainerForNgContent.formProvider.form),
      deps: [ControlContainerForNgContent]
    }
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ControlContainerForNgContent {

  constructor(@Inject(FORM_PROVIDER) public formProvider: FormProvider) { }

}
