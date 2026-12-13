import { ChangeDetectionStrategy, Component, EventEmitter, HostBinding, InjectionToken, Input, Output, inject } from '@angular/core';
import { TranslateService } from '@gjax/ng-translate';
import { ModalService } from '../services/modal.service';

export interface UploadConfig { maxSize: number }
export const UPLOAD_CONFING = new InjectionToken<UploadConfig>('upload-config');

@Component({
  selector: 'upload-btn',
  templateUrl: './upload-btn.component.html',
  styleUrls: ['./upload-btn.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class UploadBtnComponent {

  @Input() disabled: boolean;
  @Input() accept: string;
  @Input() maxSize: number = inject(UPLOAD_CONFING, { optional: true })?.maxSize || 1024 * 1024; // 1MB default
  @Input() labelCode = 'import';
  @Input() btnType = 'btn-primary';
  @Input() btnSize = 'btn-sm';
  @Input() btnMargin = 'mx-0';

  @Output() fileChange = new EventEmitter<File>();

  @HostBinding('class') padding = 'mx-1';

  constructor(private modal: ModalService, private i18n: TranslateService) { }

  changeInternal(event) {
    if (!event) {
      return;
    }

    const htmlInput = (event.target as HTMLInputElement);
    const file = htmlInput.files[0];
    if (!file) { return; }

    if (file.size > this.maxSize) {
      this.modal.error(this.i18n.translate('file_upload_max_size', this.maxSize));
      return;
    }

    this.fileChange.emit(file);
    setTimeout(() => htmlInput.value = '', 1000);
  }
}

