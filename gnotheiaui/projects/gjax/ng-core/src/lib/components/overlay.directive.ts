/*
Adapted from https://github.com/ng2-ui/overlay (MIT License)
Copyright (c) 2016 Allen Kim <allenhwkim@gmail.com>
See THIRD_PARTY_NOTICES.md in this library for the full license text.

Included to project since angular9 support, because project was not maintained and was necessary fix it

Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
*/
import { AfterViewInit, Directive, Input, ViewContainerRef } from '@angular/core';

import { NguiOverlay } from './overlay';
import { NguiOverlayManager } from './overlay-manager';

@Directive({
  selector: '[ngui-overlay], [ngui-overlay-of], [ngui-overlay-position]',
  standalone: false
})
export class NguiOverlayDirective implements AfterViewInit {

  @Input('ngui-overlay-of') overlayOf: string;
  @Input('ngui-overlay-position') overlayPosition: string;

  el: HTMLElement;        // the element this directive is assigned to
  overlayEl: HTMLElement; // <ngui-overlay> in <ngui-overlay>this.el</ngui-overlay>

  constructor(
    public viewContainerRef: ViewContainerRef,
    public overlayManager: NguiOverlayManager
  ) {
    this.el = this.viewContainerRef.element.nativeElement;
  }

  ngAfterViewInit(): void {
    this.wrapItWithOverlayTag();
    this.registerToOverlayManager();
  }

  wrapItWithOverlayTag() {
    this.overlayEl = document.createElement('ngui-overlay');
    this.overlayEl.style.display = 'none';

    this.el.parentElement.insertBefore(
      this.overlayEl, this.el.nextSibling
    );
    this.overlayEl.appendChild(this.el);
  }

  // create Overlay object,  then register this element to overlayManager
  registerToOverlayManager() {
    const positionStr: string = this.overlayPosition;

    const overlay = new NguiOverlay(this.overlayEl, {
      id: this.el.id,
      windowOverlay: this.overlayOf === 'window',
      position: positionStr
    });
    // console.log('registering overlay', overlay);
    this.overlayManager.register(overlay);
  }

}
