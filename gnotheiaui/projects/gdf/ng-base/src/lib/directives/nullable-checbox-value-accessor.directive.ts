// Generated/modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash
import { Directive, ElementRef, forwardRef, HostBinding, Input, Renderer2 } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

// (target was always ignored)

export const NULLABLE_CHECKBOX_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => NullableCheckboxControlValueAccessorDirective),
  multi: true,
};

// TODO: AR - stary umps poznal dokonca 4-stavovau logiku (null ako samostatny stav, to zatial nemam)

@Directive({
  selector: 'input[type=nullablecheckbox]',
  host: { '(change)': 'onChange()', '(blur)': 'onTouched()' },
  providers: [NULLABLE_CHECKBOX_VALUE_ACCESSOR],
  standalone: false
})
export class NullableCheckboxControlValueAccessorDirective implements ControlValueAccessor {

  constructor(private renderer: Renderer2, private elementRef: ElementRef) {
    this.renderer.setProperty(this.elementRef.nativeElement, 'type', 'checkbox');
  }

  value: boolean | null = null;

  @Input() @HostBinding('class.nullable') nullable = true;
  @Input() skipNullForUserClick = false;

  onTouched = () => { /* override parent */ };

  _onChange = (_: any) => { /* override parent */ };

  writeValue(value: any): void {
    this.value = value;
    // AR: if null value is set explicitelly, let it to be displayed
    // this.renderer.setProperty(this.elementRef.nativeElement, 'indeterminate', this.nullable ? value == null : false);
    this.renderer.setProperty(this.elementRef.nativeElement, 'indeterminate', this.nullable ? value == null : value === null);
    this.renderer.setProperty(this.elementRef.nativeElement, 'checked', value == true);
  }

  onChange = (/*target*/) => {
    // ignore value from target, but cycle values:
    let { value } = this;
    if (value === true) { value = false; }
    else if (value === false && this.nullable && !this.skipNullForUserClick) { value = null; }
    else { value = true; }

    this.writeValue(value); // also update rendered state
    this._onChange(value);
  };

  registerOnChange(fn: (_: any) => any): void {
    this._onChange = fn;
  }

  registerOnTouched(fn: () => any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.renderer.setProperty(this.elementRef.nativeElement, 'disabled', isDisabled);
  }
}
