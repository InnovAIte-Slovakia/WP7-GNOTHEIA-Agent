import { Directive, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[libModalComponentRef]',
  standalone: false
})
export class ModalComponentRefDirective {

  constructor(public viewContainerRef: ViewContainerRef) { }

}
