// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Directive, forwardRef, input, OnInit, SimpleChange } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { NgxMaskDirective, NgxMaskService } from 'ngx-mask';
import { moveDecimalPoint } from '../util/number-util';

export const PERCENT_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => PercentMaskValueAccessorDirective),
  multi: true
};

@Directive({
  selector: '[libPercentControl]',
  providers: [PERCENT_VALUE_ACCESSOR, NgxMaskService],
  standalone: false
})
export class PercentMaskValueAccessorDirective extends NgxMaskDirective implements OnInit {

  // requires "ngx-mask": "^16.4.2",

  override suffix = input('%');
  override mask = input('separator');
  override inputTransformFn = input<((value: unknown) => string | number) | null>((value) => {
    return (typeof value === 'number') ? String(moveDecimalPoint(value, 2)) : String(value);
  });

  override outputTransformFn = input<((value: string | number | undefined | null) => unknown) | null>((value) => {
    return (typeof value === 'number') ? moveDecimalPoint(value, -2) : null;
  });

  ngOnInit(): void {
    this.ngOnChanges({
      mask: new SimpleChange(undefined, this.mask(), true),
      suffix: new SimpleChange(undefined, this.suffix(), true),
      inputTransformFn: new SimpleChange(undefined, this.inputTransformFn(), true),
      outputTransformFn: new SimpleChange(undefined, this.outputTransformFn(), true),
    });
  }

}
