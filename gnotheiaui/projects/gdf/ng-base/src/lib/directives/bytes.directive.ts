import { Directive, ElementRef, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import bytes from 'bytes';

// only readOnly control

@Directive({
  selector: '[bytesControl]',
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BytesControlDirective), multi: true }],
  standalone: false
})

export class BytesControlDirective implements ControlValueAccessor {

  constructor(private elem: ElementRef<HTMLInputElement>) { }

  set value(value: string) {
    this.elem.nativeElement.value = value || '';
  }

  writeValue(value: string): void {
    this.elem.nativeElement.value = value == null ? '' : bytes(+value, {});
  }

  registerOnChange(fn: any) {/* */ }
  registerOnTouched(fn: any) { /* */ }

}
