import {
  Directive,
  forwardRef,
  inject
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';
import { DateControlValueAccessorDirective } from './date-control-value-accessor.directive';

const DATE_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => DateMonthYearControlValueAccessorDirective),
  multi: true
};

@Directive({
  selector: '[dateMonthYearControl]',
  providers: [DATE_VALUE_ACCESSOR],
  standalone: false
})
export class DateMonthYearControlValueAccessorDirective extends DateControlValueAccessorDirective {

  private i18n = inject(TranslateService);

  protected override get dateDisplayFormat(): string {
    return this.i18n.dictionary.dateMontYearDisplayFormat as string;
  }

  protected override get dateParseFormats(): string[] {
    return (this.i18n.dictionary.dateMontYearParseFormat as string)
      .split(';')
      .map((s) => s.trim());
  }


}
