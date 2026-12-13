import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { ModalFooter } from './modal.component';

@Component({
  template: `
    @if (!onlyOkButton) {
      <button #conf type="button" class="btn btn-submit"  (click)="modalComponent.close(true)" (keyup.arrowright)="disc.nativeElement.focus()">
        {{ confirmCode | translate }}
      </button>
    }
    @if (!onlyOkButton) {
      <button #disc type="button" class="btn btn-cancel" (click)="modalComponent.close(false)" (keyup.arrowleft)="conf.nativeElement.focus()">
        {{ discardCode | translate }}
      </button>
    }
    @if (onlyOkButton) {
      <button #ok type="button" class="btn btn-secondary" (click)="modalComponent.close(true)">{{ 'ok' | translate }}</button>
    }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class MessageDialogFooterComponent extends ModalFooter implements AfterViewInit {

  @Input() confirmCode = 'yes';
  @Input() discardCode = 'no';
  @Input() onlyOkButton = false;

  @ViewChild('conf', { static: false }) conf: ElementRef;
  @ViewChild('disc', { static: false }) disc: ElementRef;
  @ViewChild('ok', { static: false }) ok: ElementRef;

  ngAfterViewInit(): void {
    (this.disc || this.conf || this.ok)?.nativeElement.focus();
  }

}
