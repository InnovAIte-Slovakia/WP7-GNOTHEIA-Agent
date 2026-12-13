import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ModalFooter } from './modal.component';

@Component({
  template: `
    <button type="button" class="btn btn-primary"  (click)="modalComponent.close(true)">{{ confirmCode | translate }}</button>
    <button type="button" class="btn btn-primary" (click)="modalComponent.close('no')">{{ discardCode | translate }}</button>
    <button type="button" class="btn btn-primary" (click)="modalComponent.close(false)">{{ 'cancel' | translate }}</button>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class DialogWithCancelFooterComponent extends ModalFooter {
  @Input() confirmCode = 'yes';
  @Input() discardCode = 'no';

}
