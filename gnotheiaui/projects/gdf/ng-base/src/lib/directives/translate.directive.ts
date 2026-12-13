import { Directive, ElementRef, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';

// only readOnly control

@Directive({
  selector: '[translateControl]',
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => TranslateControlDirective), multi: true }],
  standalone: false
})

export class TranslateControlDirective implements ControlValueAccessor {

  constructor(private elem: ElementRef<HTMLInputElement>, private i18n: TranslateService) { }

  set value(value: string) {
    this.elem.nativeElement.value = value || '';
  }

  writeValue(value: string): void {
    this.elem.nativeElement.value = value == null ? '' : this.i18n.translate(value);
  }

  registerOnChange(fn: any) {/* */ }
  registerOnTouched(fn: any) { /* */ }

}
