import { Directive, ElementRef, forwardRef, inject } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';
import dayjs from 'dayjs';

// only readOnly control

@Directive({
  selector: '[durationControl]',
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => DurationControlDirective), multi: true }],
  standalone: false
})

export class DurationControlDirective implements ControlValueAccessor {

  private i18n = inject(TranslateService);

  constructor(private elem: ElementRef<HTMLInputElement>) { }

  set value(value: string) {
    this.elem.nativeElement.value = value || '';
  }

  writeValue(value: string): void {
    if (value == null || value == '') {
      this.elem.nativeElement.value = '';
      return;
    }
    // supports value as number of milliseconds or 'PT5.320S'
    const durationMs = dayjs.duration(value).asMilliseconds();
    if (durationMs <= 1000) {
      this.elem.nativeElement.value = `${this.i18n.format(durationMs, 'number2Places')} ${this.i18n.translate('milliseconds')}`;
    } else if (durationMs <= 60000) {
      this.elem.nativeElement.value = `${this.i18n.format(durationMs / 1000, 'number2Places')} ${this.i18n.translate('seconds')}`;
    } else {
      this.elem.nativeElement.value = dayjs.duration(value).humanize();
    }
  }

  registerOnChange(fn: any) {/* */ }
  registerOnTouched(fn: any) { /* */ }

}
