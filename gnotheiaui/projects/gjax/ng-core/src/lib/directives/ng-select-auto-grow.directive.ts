// Generated/modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/deepseek-v4.1-flash

import { Directive, HostBinding, Inject, Input, OnChanges, Renderer2, SimpleChanges, DOCUMENT } from '@angular/core';
import { outputToObservable } from '@angular/core/rxjs-interop';
import { NgSelectComponent } from '@ng-select/ng-select';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { delay } from 'rxjs/operators';
import { reduce } from 'lodash-es';

const ADD_WIDTH = 35; // padding + scrollbar, etc..


@UntilDestroy()
@Directive({
  selector: 'ng-select[ngSelectAutoGrow]',
  standalone: false
})
/**
 *  Directive that will expand dropdown width according to longest item
 */
export class NgSelectAutoGrowDirective implements OnChanges {

  @Input() items: any[];
  private maxWidth: number;

  @Input() appendTo: string;
  @Input() expandWidth: number;

  @HostBinding('class.expand-width') get hasExpandWidth() {
    return !!this.expandWidth;
  }

  constructor(private ngSelectComponent: NgSelectComponent, private renderer: Renderer2, @Inject(DOCUMENT) private document: Document) {

    // ng-select v24 — outputs are OutputEmitterRef, subscribe via outputToObservable
    outputToObservable(this.ngSelectComponent.openEvent)
      .pipe(untilDestroyed(this), delay(0))
      .subscribe(() => this.applyWidth());
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!('items' in changes)) { return; }
    setTimeout(() => this.applyWidth(), 0);
  }

  private applyWidth() {
    const dropDownListbox = this.document.body.querySelector(`#${this.ngSelectComponent.dropdownId}`);
    if (!dropDownListbox) { return; }

    // ng-select v24 renders the dropdown through a CDK overlay portal, so the generated
    // dropdownId now sits on the listbox element INSIDE the panel instead of on the panel
    // host element (as in v14). Sizing the listbox would make the option rows overflow the
    // panel background; the panel itself must be sized.
    const dropDownElement = dropDownListbox.closest('.ng-dropdown-panel') ?? dropDownListbox;

    let maxWidth = reduce(dropDownElement.querySelectorAll('.ng-option'), (max, node) => Math.max(node.scrollWidth, max), 0);
    maxWidth = Math.min(maxWidth, this.maxWidth || Infinity);

    this.renderer.setStyle(dropDownElement, 'width', `${maxWidth + ADD_WIDTH}px`);
    (!this.ngSelectComponent.appendTo()) && this.renderer.setStyle(dropDownElement, 'min-width', '100%');
  }

}
