import { Directive, Input } from '@angular/core';
import { NgModel } from '@angular/forms';

@Directive({
  selector: '[trimPscOnMask]',
  standalone: false
})
export class TrimPscOnMaskDirective {

  // if we change mask, previous value needs to be cleared
  // (in our case we have no mask or '000 00')

  constructor(private ngModel: NgModel) { }

  @Input()
  set mask(mask: string) {
    if (mask && this.ngModel.value?.length > 5) {
      setTimeout(() => this.ngModel.control.setValue(this.ngModel.value.replace(/\s/g, '').substring(0, 5)), 100);
    }
  }


}
