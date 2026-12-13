import { Directive, Input } from '@angular/core';

@Directive({
  selector: '[validationMessages]',
  standalone: false
})
// Use to define custom error messages per validator (see field component, how is this used)
export class ValidationMessagesDirective {
  @Input() validationMessages: { [key: string]: string };
}
