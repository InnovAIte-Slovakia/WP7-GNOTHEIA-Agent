// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
// DOM KeyboardEvent
import { Directive, forwardRef, input, OnInit, SimpleChange } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { NgxMaskDirective, NgxMaskService } from 'ngx-mask';

export const STRING_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => IbanValueAccessorDirective),
  multi: true
};

@Directive({
  selector: '[ibanValueFormatter]',
  providers: [STRING_VALUE_ACCESSOR, NgxMaskService],
  standalone: false
})
export class IbanValueAccessorDirective extends NgxMaskDirective  implements OnInit {

  override mask = input('CCCC CCCC CCCC CCCC CCCC CCCC CCCC CCCC CC');
  override patterns = input<Record<string, { pattern: RegExp; optional?: boolean; symbol?: string }>>({
    C: {
      pattern: new RegExp('[a-zA-Z0-9]'),
    }
  });

  ngOnInit(): void {
    this.ngOnChanges({
      mask: new SimpleChange(undefined, this.mask(), true),
      patterns: new SimpleChange(undefined, this.patterns(), true)
    });
  }

  override onInput(e: KeyboardEvent): void {
    const target = e.target as HTMLInputElement;
    target.value = target.value.toUpperCase();
    super.onInput(e);
  }

}
