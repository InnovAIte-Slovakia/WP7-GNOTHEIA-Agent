import { ChangeDetectionStrategy, Component, ContentChild, EventEmitter, HostBinding, Input, Output, inject } from '@angular/core';
import { NgModel } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';
import bytes from 'bytes';
import { UPLOAD_CONFING } from './upload-btn.component';

@Component({
  selector: 'upload-input-group',
  templateUrl: './upload-input-group.component.html',
  styleUrls: ['./upload-input-group.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class UploadInputGroupComponent {
  @Input() disabled: boolean;
  @Input() accept: string;
  @Input() maxSize: number = inject(UPLOAD_CONFING, { optional: true })?.maxSize || 1024 * 1024; // 1MB default;
  @Input() clearBtn = false;
  @Input() multiple = false;

  @Output() fileChange = new EventEmitter<File>();
  @Output() filesChange = new EventEmitter<File[]>(); // emits if multiple=true
  @Output() fileClear = new EventEmitter<void>();

  @HostBinding('class.input-group') inputGroup = true;

  @ContentChild(NgModel) childModel: NgModel;

  constructor(private i18n: TranslateService) { }

  changeInternal(event) {
    if (!event) {
      return;
    }

    const input: HTMLInputElement = event.target;
    const files = Array.from(input.files);
    if (!files.length) { return; }

    const valid = files.every((file) => {
      if (file.size > this.maxSize) {
        this.childModel.control.setErrors({ limitError: { message: this.i18n.translate('file_upload_max_size', bytes(this.maxSize)) } });
        this.childModel.control.markAsTouched();
        input.value = null;
        return false;
      }
      if (this.accept && !this.accept.split(',').some((ext) => file.name.endsWith(ext))) {
        this.childModel.control.setErrors({ extensionError: { message: this.i18n.translate('invalidFileType') } });
        this.childModel.control.markAsTouched();
        input.value = null;
        return false;
      }
      return true;
    });
    if (!valid) { return; }


    input.value = null;
    if (this.multiple) {
      this.filesChange.emit(files);
    } else {
      this.fileChange.emit(files[0]);
    }
  }
}

