import {
  Directive, ElementRef, forwardRef, HostListener, Inject, InjectionToken, OnDestroy, OnInit, Optional, Renderer2
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';
import dayjs from 'dayjs';
import { DATE_TIME_FORMAT_PROVIDER, IDateTimeFormatProvider } from './date-time-format-provider';

const DATE_FORMAT_ISO = 'YYYY-MM-DD';

export const DATE_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => DateControlValueAccessorDirective),
  multi: true
};

export interface IDateValueAccessorConfig { // more props can be added as needed
  infinityDate?: string;
  infinityDateDisplay?: string;
}
export const DATE_VALUE_ACCESSOR_CONFIG = new InjectionToken<IDateValueAccessorConfig>('DATE_VALUE_ACCESSOR_CONFIG');

@Directive({
  selector: '[dateControl]',
  providers: [DATE_VALUE_ACCESSOR],
  standalone: false
})
export class DateControlValueAccessorDirective implements ControlValueAccessor, OnInit, OnDestroy {

  private _langChangeSubs: any;

  private infinityDate: string; // date that is displayed as infinityDateDisplay
  private infinityDateDisplay = '';

  protected get dateDisplayFormat(): string {
    return this.formatProvider?.getFormats().dateDisplayFormat
      ?? this.translateService.dictionary.dateDisplayFormat as string;
  }

  protected get dateParseFormats(): string[] {
    const fromProvider = this.formatProvider?.getFormats().dateParseFormats;
    if (fromProvider) { return fromProvider; }
    return (this.translateService.dictionary.dateParseFormats as string)
      .split(';')
      .map((s) => s.trim());
  }

  private _lastIsoValue: string;

  constructor(private _renderer: Renderer2, private _elementRef: ElementRef, private translateService: TranslateService,
    @Optional() @Inject(DATE_VALUE_ACCESSOR_CONFIG) conf: IDateValueAccessorConfig,
    @Optional() @Inject(DATE_TIME_FORMAT_PROVIDER) private formatProvider?: IDateTimeFormatProvider) {
    if (conf) {
      Object.assign(this, conf);
    }
  }

  public ngOnInit() {
    this._langChangeSubs = this.translateService.langChanged.subscribe((lang) => this.changeFormat(lang));
    this.changeFormat(this.translateService.lang);
  }

  public ngOnDestroy() {
    this._langChangeSubs && this._langChangeSubs.unsubscribe();
  }

  // @HostListener('blur', [])
  public onTouched = () => { /*empty*/ };

  public onChange = (_: any) => { /*empty*/ };

  // Modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash: TS6 — $event.target typed as EventTarget, cast added here (was '$event.target.value' binding)
  @HostListener('blur', ['$event.target'])
  public _handleBlur(target: EventTarget) {
    this.onTouched();
    if (!this._lastIsoValue) { return; }
    const formatValue = dayjs(this._lastIsoValue).format(this.dateDisplayFormat);
    if (formatValue != (target as HTMLInputElement).value && this._lastIsoValue != this.infinityDate) {
      this._renderer.setProperty(this._elementRef.nativeElement, 'value', formatValue);
    }
  }

  @HostListener('input', ['$event.target'])
  public _handleInput(target: EventTarget): void {
    let value = (target as HTMLInputElement).value;
    value = value?.trim();
    if (this._elementRef.nativeElement.type !== 'date') {
      const valueWithoutSpaces = value.replace(/\s/g, ''); // to accept DD. MM. YYYY (and no need to specify such format and all combinations)
      const parsedValue = this.dateParseFormats
        .map((format) => dayjs(valueWithoutSpaces, format, true))
        .find((m) => m.isValid());

      if (parsedValue) {
        // do not set formated value here!!
        // user may have deleted something in middle of string, and result is still valid date, and would be reformatted
        // e.g. if we have display format DD.MM.YYYY and user would delete '1' from '13. 02. 2024', it would change to '03. 02. 2024' immediatelly (with cursor at end)
        //
        // const formatted = parsedValue.format(this.dateDisplayFormat);
        // this._renderer.setProperty(this._elementRef.nativeElement, 'value', formatted);
        value = parsedValue.format(DATE_FORMAT_ISO);
        this._lastIsoValue = value;
      } else {
        this._lastIsoValue = null; // AR: hopefully this will not break anything
      }
    }
    if (value === '') { value = null; }
    this.onChange(value);
  }

  public writeValue(value) {
    this._lastIsoValue = value;
    if (this._elementRef.nativeElement.type !== 'date') {
      const d = dayjs(value, DATE_FORMAT_ISO, true);
      if (d.isValid()) {
        value = d.format(this.dateDisplayFormat);
      }
    }
    let normalizedValue = value == null ? '' : value;
    if (this.infinityDate && this._lastIsoValue == this.infinityDate) {
      normalizedValue = this.infinityDateDisplay;
    }
    this._renderer.setProperty(this._elementRef.nativeElement, 'value', normalizedValue);
  }

  public registerOnChange(fn: (_: any) => void): void { this.onChange = fn; }
  public registerOnTouched(fn: () => void): void { this.onTouched = fn; }

  public setDisabledState(isDisabled: boolean) {
    this._renderer.setProperty(this._elementRef.nativeElement, 'disabled', isDisabled);
  }

  private changeFormat(lang: string) {
    this.writeValue(this._lastIsoValue);
  }
}
