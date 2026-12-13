import { Directive } from '@angular/core';
import { NgModel } from '@angular/forms';

@Directive({
  selector: '[ngModelStandalone]',
  standalone: false
})
export class NgModelStandaloneDirective {

  constructor(model: NgModel) {
    model.options = Object.assign({}, model.options, { standalone: true });
  }

}
