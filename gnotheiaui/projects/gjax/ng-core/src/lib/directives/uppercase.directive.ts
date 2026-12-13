import { Directive, HostListener, forwardRef } from '@angular/core';
import { DefaultValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

// we just use value accessor API, but no need to provide this component as value accessor
const VALUE_ACCESSOR: any = { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UppercaseDirective), multi: true };

@Directive({
  selector: '[uppercase]',
  providers: [VALUE_ACCESSOR],
  standalone: false
})
export class UppercaseDirective extends DefaultValueAccessor {

  @HostListener('input', ['$event'])
  input($event: InputEvent) {
    const target = $event.target as HTMLInputElement;
    const start = target.selectionStart;

    target.value = target.value.toUpperCase();
    target.setSelectionRange(start, start);

    this.onChange(target.value);
  }
}
