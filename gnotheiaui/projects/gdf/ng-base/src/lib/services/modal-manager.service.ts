// Generated/modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash (ng20 DOCUMENT import repath migration)

import { Inject, Injectable, Renderer2, RendererFactory2, DOCUMENT } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';

@Injectable({ providedIn: 'root' })
export class ModalManagerService {
  private renderer: Renderer2;

  // store last focused dialog.id to prevent refocusing
  private lastFocusedId: string | number;

  constructor(
    private rendererFactory: RendererFactory2,
    @Inject(DOCUMENT) private _document: HTMLDocument
  ) {
    this.renderer = this.rendererFactory.createRenderer(null, null);
  }

  public getModalClass(modalRef: BsModalRef): string {
    return `app-modal-${modalRef.id}`;
  }

  public minimize(modalRef: BsModalRef, minimize: boolean = true) {
    const container = this.getMinimizeNode();
    const elem = modalRef.content?._elementRef.nativeElement;
    const modalElemRef = this.getClosestMatchingAncestor(elem as HTMLElement, '.modal');

    this.renderer.appendChild(minimize ? container : document.body, modalElemRef);
  }

  private getMinimizeNode(): Element {
    let minContainer = this._document.querySelector('.modal-minimize-container');
    if (!minContainer) {
      minContainer = this.renderer.createElement('div');
      minContainer.classList.add('modal-minimize-container');
      this.renderer.appendChild(document.body, minContainer);
    }

    return minContainer;
  }

  public focus(modalRef: BsModalRef, evt?: MouseEvent) {
    if (!modalRef.id || modalRef.id == this.lastFocusedId) {
      return;
    }

    const elem = modalRef.content?._elementRef.nativeElement;
    if (elem) {
      const modalElemRef = this.getClosestMatchingAncestor(elem as HTMLElement, '.modal');
      const lastActiveElement = evt?.target as Node;

      let focusIn = false;
      if (modalElemRef.contains(lastActiveElement)) { // check if focus is inside modal
        const focusableNodes = ['TEXTAREA', 'INPUT', 'LABEL', 'BUTTON'];
        const role = (lastActiveElement as any).getAttribute ? (lastActiveElement as any).getAttribute('role') : '';
        if (focusableNodes.indexOf(lastActiveElement.nodeName) !== -1 || role == 'button') {
          focusIn = true;
        }
      }

      this.bubbleUpModal(modalElemRef);

      if (!focusIn) {
        const appPage = modalElemRef.querySelector<HTMLElement>('app-page');
        this.focusAppPage(appPage);
      }
    }

    this.lastFocusedId = modalRef.id;
  }

  private focusAppPage(appPage: HTMLElement) {
    if (!appPage) { return; }
    setTimeout(() => {
      this.renderer.setAttribute(appPage, 'tabindex', '0');
      appPage.focus();
      this.renderer.setAttribute(appPage, 'tabindex', '-1');
    }, 0);
  }

  private bubbleUpModal(modalElemRef): void {
    // move all modals that are after 'modalElemRef' before this node
    // modalElemRef will bubble up on top of all modals
    const sibling = this.renderer.nextSibling(modalElemRef);

    if (sibling && sibling.classList.contains('modal')) {
      const restoreScrollPositions = [];
      (sibling.querySelectorAll('*') as NodeList).forEach((node: any) => {
        if (node.scrollTop != 0 || node.scrollLeft != 0) {
          restoreScrollPositions.push({
            node,
            y: node.scrollTop,
            x: node.scrollTop,
          });
        }
      });

      this.renderer.insertBefore(document.body, sibling, modalElemRef);
      restoreScrollPositions.forEach((item) => {
        item.node.scrollTop = item.y;
        item.node.scrollLeft = item.x;
      });

      this.bubbleUpModal(modalElemRef);
    }

    return;
  }

  focusPrevious() {
    const modalContainers = this._document.querySelectorAll<HTMLElement>('modal-container');
    const modalContainer = Array.from(modalContainers).pop();
    let appPage: HTMLElement;
    if (modalContainer) {
      appPage = modalContainer.querySelector('app-page');
      if (!appPage) {
        return;
      }
    } else {
      appPage = this._document.querySelector<HTMLElement>('router-outlet + ng-component > app-page');
    }
    appPage && this.focusAppPage(appPage);
  }

  resize(elem, size: { width?: number, height?: number }) {
    // classes are not set yet, othewise selector should be '.modal-dialog';
    const modalElem = this.getClosestMatchingAncestor(elem, 'div[role=document]');
    if (modalElem) {
      this.renderer.setStyle(modalElem, 'width', `${size.width}px`);
      this.renderer.setStyle(modalElem, 'height', `${size.height}px`);
    }
  }

  getClosestMatchingAncestor(element: HTMLElement, selector: string) {
    let currentElement = element.parentElement as HTMLElement | null;

    while (currentElement) {
      // IE doesn't support `matches` so we have to fall back to `msMatchesSelector`.
      if (currentElement.matches ? currentElement.matches(selector) :
        (currentElement as any).msMatchesSelector(selector)) {
        return currentElement;
      }

      currentElement = currentElement.parentElement;
    }

    return null;
  }

}
