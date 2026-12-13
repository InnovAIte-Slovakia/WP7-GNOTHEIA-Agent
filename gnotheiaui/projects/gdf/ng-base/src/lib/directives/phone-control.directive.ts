import { Directive, ElementRef, forwardRef, HostListener, Renderer2 } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { PhoneService } from '../services/phone.service';

@Directive({
  selector: '[phoneControl]',
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => PhoneControlDirective), multi: true }],
  standalone: false
})

export class PhoneControlDirective implements ControlValueAccessor {

  constructor(private elem: ElementRef<HTMLInputElement>, private phoneService: PhoneService, private renderer: Renderer2) { }

  get value() {
    return this.elem.nativeElement.value;
  }

  set value(value: string) {
    this.elem.nativeElement.value = value || '';
  }

  // Modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash: host bindings are typechecked under TS6 — $event must be declared
  @HostListener('input', ['$event']) onInputChange(event) {
    let modelValue = this.value;
    if (this.phoneService.isValid(modelValue)) {
      modelValue = this.phoneService.toModelFormat(modelValue);
    }
    this.onChange(modelValue);
    this.onTouched();
  }

  @HostListener('blur', ['$event'])
  onBlur(evt) {
    const value = this.elem.nativeElement.value;
    if (value && this.phoneService.isValid(value)) {
      this.elem.nativeElement.value = this.phoneService.format(value);
    }
  }

  writeValue(value: string): void {
    if (value && this.phoneService.isValid(value)) {
      value = this.phoneService.format(value);
    }
    this.value = value;
  }

  onChange: (any) => void = () => null;
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  onTouched: () => void = () => null;
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  public setDisabledState(isDisabled: boolean) {
    this.renderer.setProperty(this.elem.nativeElement, 'disabled', isDisabled);
  }

}
