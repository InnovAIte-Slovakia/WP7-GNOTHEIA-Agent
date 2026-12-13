// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Component, forwardRef, inject, Input, QueryList, ViewChildren, ChangeDetectionStrategy } from '@angular/core';
import { AbstractControl, ControlValueAccessor, NG_VALIDATORS, NG_VALUE_ACCESSOR, NgModel, ValidationErrors, Validator } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';

@Component({
  selector: 'app-list-editor',
  templateUrl: './list-editor.component.html',
  styleUrl: './list-editor.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ListEditorComponent),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => ListEditorComponent),
      multi: true,
    },
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ListEditorComponent implements ControlValueAccessor, Validator {

  @Input() type: 'text' | 'datetime' | 'email' | 'select' | string = 'text';
  @Input() ngSelectEnumName: string;
  @Input() labelClass = 'field-label';
  @Input() labelCode: string;
  @Input() fieldClass = 'field-content';
  @Input() showEmptyControl = true;
  @Input() required = false;

  @ViewChildren(NgModel)
  private childModels: QueryList<NgModel>;
  private i18n = inject(TranslateService);

  items: any[] = [];
  disabled = false;

  onChange: any = () => { /* */ };
  onTouched: any = () => { /* */ };

  writeValue(value: any[]) {
    this.items = value ? [...value] : [];
  }

  registerOnChange(fn) {
    this.onChange = fn;
  }

  registerOnTouched(fn) {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean) {
    this.disabled = isDisabled;
  }

  addItem() {
    if (this.disabled) {
      return;
    }
    this.items.push('');
    this.onChange([...this.items]);
    this.onTouched();
  }

  removeItem(index: number) {
    if (this.disabled) {
      return;
    }
    this.items.splice(index, 1);
    this.onChange([...this.items]);
    this.onTouched();
  }

  handleInput() {
    this.onChange([...this.items]);
  }

  public validate(control: AbstractControl): ValidationErrors | null {
    const { value } = control;
    if (!value) { return null; }

    const invalid = this.childModels.some((m) => m.invalid && !m.isDisabled);
    if (!invalid) {
      return null;
    }

    this.childModels.forEach((m) => m.control.markAllAsTouched());
    const validationErrors = {
      invalidListEditor: {
        value,
        message: this.i18n.translate('validation_invalidListEditor'),
      }
    };
    return validationErrors;
  }

}



