// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Component, EventEmitter, inject, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { ModalService } from '@gdf/ng-base/services/modal.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-edit-buttons',
  styleUrls: ['./edit-buttons.component.scss'],
  templateUrl: './edit-buttons.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})

export class EditButtonsComponent {

  private modal = inject(ModalService);

  @Input() hideCancelButton = false;
  @Input() confirmDirtyCancel = false;
  @Input({ required: true }) disabled = false;
  @Input({ required: true }) dirty = false;
  @Input() btnClass = 'btn btn-menu';

  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() submit = new EventEmitter<void>();
  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() reset = new EventEmitter<void>();
  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() cancel = new EventEmitter<void>();

  public submitClick() {
    this.submit.emit();
  }

  public async cancelClick() {
    if (this.confirmDirtyCancel && this.dirty && ! await this.confirmDirty()) { return; }
    this.cancel.emit();
  }

  public async resetClick() {
    if (this.dirty && ! await this.confirmDirty()) { return; }
    this.reset.emit();
  }

  private confirmDirty() {
    return firstValueFrom(this.modal.question('msgConfirmDirty', true));
  }

}
