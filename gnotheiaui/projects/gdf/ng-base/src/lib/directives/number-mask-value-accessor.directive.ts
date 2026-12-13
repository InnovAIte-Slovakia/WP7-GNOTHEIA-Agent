// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Directive, ElementRef, forwardRef, inject, Injectable, input, Input, OnInit, SimpleChange } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { repeat } from 'lodash-es';
import { NgxMaskDirective, NgxMaskService } from 'ngx-mask';
// used in onInput override

export const NUMBER_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => NumberMaskValueAccessorDirective),
  multi: true
};

@Injectable()
class CustomMaskService extends NgxMaskService {
  // service ensures that when displaying value from model, min & max decimal places are applied in formatted value

  minDecimalPlaces: number;
  maxDecimalPlaces: number;


  override applyMask(inputValue: string, maskExpression: string, position?: number, justPasted?: boolean, backspaced?: boolean, cb?: any): string {
    // super.applyMask will change writingValue flag, so initially is the value placed without decimal places
    const isWritingValue = this.writingValue;

    let retVal = super.applyMask(inputValue, maskExpression, position, justPasted, backspaced, cb);
    if (retVal && isWritingValue && this.minDecimalPlaces && !this.hasMinPlaces(retVal)) {
      retVal = this.addMinPlaces(retVal);
      this.actualValue = retVal;
    }
    if (retVal && isWritingValue && this.maxDecimalPlaces && !this.hasMaxPlaces(retVal)) {
      retVal = this.stripToMaxPlaces(retVal);
      this.actualValue = retVal;
    }
    return retVal;
  }

  get decimalMarkerStr() {
    return this.decimalMarker as string; // nepouzivame variantu [];
  }

  private hasMinPlaces(value: string) {
    const { decimalMarkerStr } = this;
    return value.includes(decimalMarkerStr) && value.split(decimalMarkerStr).pop().length >= this.minDecimalPlaces;
  }

  private hasMaxPlaces(value: string) {
    const { decimalMarkerStr } = this;
    return value.includes(decimalMarkerStr) && value.split(decimalMarkerStr).pop().length <= this.maxDecimalPlaces;
  }

  private addMinPlaces(value: string) {
    const { decimalMarkerStr, minDecimalPlaces } = this;
    if (!value.includes(decimalMarkerStr)) {
      return `${value}${decimalMarkerStr}${repeat('0', minDecimalPlaces)}`;
    }
    return `${value}${repeat('0', this.minDecimalPlaces - value.split(decimalMarkerStr).pop().length)}`;
  }

  private stripToMaxPlaces(value: string) {
    const { decimalMarkerStr, maxDecimalPlaces } = this;
    if (!value.includes(decimalMarkerStr)) {
      return value;
    }
    const [base, decimal] = value.split(decimalMarkerStr);
    return `${base}${decimalMarkerStr}${decimal.substring(0, maxDecimalPlaces)}`;
  }

}

@Directive({
  selector: '[libNumberControl]',
  providers: [NUMBER_VALUE_ACCESSOR, CustomMaskService, { provide: NgxMaskService, useClass: CustomMaskService }],
  standalone: false
})
export class NumberMaskValueAccessorDirective extends NgxMaskDirective implements OnInit {

  // eslint-disable-next-line @angular-eslint/no-input-rename
  override mask = input('separator', { alias: 'numberMask' }); // custom alias, not to use original mask directive
  override thousandSeparator = input(' ');
  override decimalMarker = input<'.' | ',' | ['.' | ',', '.' | ',']>(',');
  override allowNegativeNumbers = input(true);

  private _inputEl: ElementRef<HTMLInputElement> = inject(ElementRef<HTMLInputElement>);

  /** Adds trailing (significant) decimal places (pads with zeros) when programatically setting value */
  @Input() set minDecimalPlaces(minDecimalPlaces: number) {
    (this._maskService as CustomMaskService).minDecimalPlaces = minDecimalPlaces;
  }

  /** Strips trailing (significant) decimal places when programatically setting value */
  @Input() set maxDecimalPlaces(maxDecimalPlaces: number) {
    (this._maskService as CustomMaskService).maxDecimalPlaces = maxDecimalPlaces;
  }

  ngOnInit(): void {
    this.ngOnChanges({ // AR: fake @Input initialization
      mask: new SimpleChange(undefined, this.mask(), true),
      thousandSeparator: new SimpleChange(undefined, this.thousandSeparator(), true),
      decimalMarker: new SimpleChange(undefined, this.decimalMarker(), true),
      allowNegativeNumbers: new SimpleChange(undefined, this.allowNegativeNumbers(), true)
    });
  }

  override async writeValue(controlValue: unknown): Promise<void> {
    // - is represented as NaN in model, keep - in input, will be cleared on blur if left in input
    if (Number.isNaN(controlValue) && this._inputEl.nativeElement.value == '-') {
      return;
    }
    return super.writeValue(controlValue);
  }

  override onInput(e: KeyboardEvent): void {
    // solves issue, when pasting number formated with EN formatter (if dot as decimal detected)
    if ((this as any)._justPasted) {
      const target = e.target as HTMLInputElement;
      if (/,?.*\./.test(target.value)) {
        target.value = target.value.replace(/,/g, '').replace(/\./g, ',');
      }

    }
    super.onInput(e);
  }

  override registerOnChange(fn) {
    super.registerOnChange((val) => fn(val === '' ? null : val)); // not to get empty string (same as we had when we used input[type=number])
  }

  override onBlur(e): void {
    if (this._maskService.actualValue == '-') {
      this._maskService.actualValue = '';
      this._inputEl.nativeElement.value = '';
    }
    super.onBlur(e);
  }

}
