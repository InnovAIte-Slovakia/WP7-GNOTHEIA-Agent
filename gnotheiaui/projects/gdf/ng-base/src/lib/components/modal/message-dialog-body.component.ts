import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ModalBody } from './modal.component';

@Component({
  template: `
    @if (isHtml) {
      <p [innerHTML]="isCode ? (message | translate) : message" class="text-center message-wrapper"></p>
    } @else {
      <p class="text-center message-wrapper">{{ isCode ? (message | translate) : message }}</p>
    }
    `,
  styles: [':host { padding: 0 1em; display: block; width: 100%; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class MessageDialogBodyComponent extends ModalBody {
  @Input() type = '';
  @Input() isCode = false;
  @Input() isHtml = false;
  @Input() message: string;
}
