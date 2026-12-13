// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Component, ElementRef, forwardRef, HostBinding, inject, Input, OnDestroy, OnInit, Renderer2, ChangeDetectionStrategy } from '@angular/core';
import { AbstractControl, ControlValueAccessor, NG_VALIDATORS, NG_VALUE_ACCESSOR, ValidationErrors, Validator, ValidatorFn } from '@angular/forms';
import { ImportFileService } from '@app/common/services/import-file.service';
import { ErrorService } from '@gdf/ng-base/services/error.service';
import { DownloadService } from '@gjax/ng-core/services/download.service';
import { TranslateService } from '@gjax/ng-translate';
import { Uri } from '@gjax/uri';
import { FileUploadControl, FileUploadValidators } from '@iplab/ngx-file-upload';
import { firstValueFrom } from 'rxjs';
import { FileUploaderType } from './file-uploader-type';

interface IFileUploadControlConfiguration {
  discardInvalid?: boolean;
  disabled?: boolean;
  multiple?: boolean;
  listVisible?: boolean;
  accept?: string[];
  native?: boolean;
}

interface ValidationError {
  actual?: any;
  file?: File;
  [key: string]: any;
}

const CONFIFURATION_DEFAULT: IFileUploadControlConfiguration = {
  listVisible: true, discardInvalid: true
};

const CONFIFURATION_DEFAULT_SIMPLE: IFileUploadControlConfiguration = {
  discardInvalid: true, multiple: false
};

interface DmsFile {
  dmsId: string,
  fileSize: number,
  contentType: string,
  fileName: string,
  dmsUrl: string
}

@Component({
  selector: 'file-uploader-component',
  templateUrl: './file-uploader.component.html',
  styleUrls: ['./file-uploader.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,

      useExisting: forwardRef(() => FileUploaderComponent),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => FileUploaderComponent),
      multi: true,
    },
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class FileUploaderComponent implements OnInit, OnDestroy, ControlValueAccessor, Validator {
  @Input() dms: boolean = false;
  @Input() multiple: boolean = false;
  @Input() accept: string;
  @Input() configuration: IFileUploadControlConfiguration;
  @Input() validators?: ValidatorFn | Array<ValidatorFn>;
  @Input() controlType: FileUploaderType = 'default';
  @Input() allowDownload: boolean = false;

  private download = inject(DownloadService);
  private renderer = inject(Renderer2);
  private elementRef = inject(ElementRef);
  private importFileService = inject(ImportFileService);
  private errSvc = inject(ErrorService);
  protected i18n = inject(TranslateService);

  @HostBinding('class.uploder-simple') isSimple: boolean = false;

  public fileUploadControl: FileUploadControl;
  public disabled: boolean = false;
  public hasFiles: boolean = false;
  public currentValue;

  private onTouched: () => void;
  private onChange: (value: Array<File> | File | DmsFile) => void;

  private config: IFileUploadControlConfiguration;
  private discardErrors: Array<ValidationError>;

  public ngOnInit(): void {
    this.config = this.controlType === 'default' ? CONFIFURATION_DEFAULT : CONFIFURATION_DEFAULT_SIMPLE;
    this.isSimple = this.controlType === 'simple';

    if (this.configuration) {
      this.config = {
        ...this.config,
        ...this.configuration
      };
    }

    if (this.accept) {
      this.config.accept = this.accept.split(',');

      if (!this.validators) {
        this.validators = [FileUploadValidators.accept(this.config.accept)];
      }
    }

    this.fileUploadControl = new FileUploadControl(this.config, this.validators as any);
    this.fileUploadControl.valueChanges.subscribe(async (values: Array<File>) => {
      if (!this.onChange) {
        return;
      }

      if (this.dms) {
        if (values && values.length > 0) {
          firstValueFrom(this.importFileService.import(values[0]))
            .then((dms) => {
              this.setCurrentValue([dms]);
              this.onChange(this.multiple ? this.currentValue : this.currentValue[0]);
            }).catch((err) => this.errSvc.onError(err));;
        } else {
          this.setCurrentValue([]);
          this.onChange(this.multiple ? [] : null);
        }

        return;
      }

      if (!this.filesArraysEqual(this.currentValue, values)) {
        const formValue = !values || values.length == 0 ? null : this.isSimple ? values[0] : values;
        this.onChange(formValue);
        this.setCurrentValue(values);
      }
    });

    this.fileUploadControl.discardedValueChanges.subscribe((errors: Array<ValidationError>) => {
      this.discardErrors = errors;
    });
  }

  public ngOnDestroy(): void {
    this.fileUploadControl.valueChanges.unsubscribe();
  }

  writeValue(data): Promise<void> {
    if (this.dms) {
      if (data && data.dmsId) {
        this.setCurrentValue([data]);
      } else {
        this.setCurrentValue([]);
      }
      return;
    }

    this.setCurrentValue(data || []);
    this.fileUploadControl.setValue(this.currentValue);
  }

  public get fileName() {
    if (!this.hasFiles) {
      return null;
    }

    const value = this.currentValue[0];
    return this.dms ? value.fileName : value.name;
  }

  public registerOnChange(fn: (value: Array<File> | File | DmsFile) => void): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.fileUploadControl.disable(isDisabled);

    if (this.disabled) {
      this.renderer.setAttribute(this.elementRef.nativeElement, 'disabled', '');
    } else {
      this.renderer.removeAttribute(this.elementRef.nativeElement, 'disabled');
    }
  }

  private setCurrentValue(value) {
    this.currentValue = value;
    this.hasFiles = this.currentValue && this.currentValue.length > 0;
  }

  public clear() {
    this.fileUploadControl.clear();
    this.setCurrentValue([]);
  }

  private filesArraysEqual(a, b) {
    if (a === b) return true;
    if (a == null && (b != null && b.length == 0)) return false;
    if (b == null && (a != null && a.length == 0)) return false;
    if (a.length !== b.length) return false;

    for (let i = 0; i < a.length; ++i) {
      const file1 = a[i];
      const file2 = b[i];

      if (file1.name !== file2.name || file1.size !== file2.size)
        return false;
    }
    return true;
  }

  validate(control: AbstractControl): ValidationErrors | null {
    if (this.dms && this.discardErrors) {
      this.discardErrors = null;
      return { error: { message: this.i18n.translate('invalidFile') } };
    }
    return null;
  }

  public async downloadFile() {
    if (this.dms) {
      const document = this.currentValue[0];
      const dmsUrl = document.dmsUrl ? document.dmsUrl : `dms/document/${document.dmsId}`;
      const url = Uri.resolveSvcCtx(`/${dmsUrl}/content/download`);
      this.download.saveFileFromUrl(url);
    } else {
      //download 'File' from memory
    }
  }
}


