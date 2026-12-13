import {
  Directive,
  ElementRef,
  HostListener,
  Inject,
  OnDestroy,
  OnInit,
  Optional,
  Renderer2,
  forwardRef
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';
import dayjs from 'dayjs';
import { DATE_TIME_FORMAT_PROVIDER, IDateTimeFormatProvider } from './date-time-format-provider';

const DATE_FORMAT_ISO = 'YYYY-MM-DD[T]HH:mm:ss';
const PARSE_FORMATS = ['YYYY-MM-DD[T]HH:mm:ss', 'YYYY-MM-DD[T]HH:mm', 'YYYY-MM-DD[T]HH:mm:ss.SSS'];

export const DATETIME_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => DateTimeControlValueAccessorDirective),
  multi: true
};

@Directive({
  selector: '[dateTimeControl]',
  providers: [DATETIME_VALUE_ACCESSOR],
  standalone: false
})
export class DateTimeControlValueAccessorDirective implements ControlValueAccessor, OnInit, OnDestroy {

  private _langChangeSubs: any;

  private get dateTimeDisplayFormat(): string {
    return this.formatProvider?.getFormats().dateTimeDisplayFormat
      ?? this.translateService.dictionary.dateTimeDisplayFormat as string;
  }

  private get dateTimeParseFormats(): string[] {
    const fromProvider = this.formatProvider?.getFormats().dateTimeParseFormats;
    if (fromProvider) { return fromProvider; }
    return (this.translateService.dictionary.dateTimeParseFormat as string)
      .split(';')
      .map((s) => s.trim());
  }

  private _lastIsoValue: string;

  constructor(
    private _renderer: Renderer2, private _elementRef: ElementRef, private translateService: TranslateService,
    @Optional() @Inject(DATE_TIME_FORMAT_PROVIDER) private formatProvider?: IDateTimeFormatProvider) {
  }

  public ngOnInit() {
    this._langChangeSubs = this.translateService.langChanged.subscribe((lang) => this.changeFormat(lang));
    this.changeFormat(this.translateService.lang);
  }

  public ngOnDestroy() {
    this._langChangeSubs && this._langChangeSubs.unsubscribe();
  }

  @HostListener('blur', [])
  public onTouched = () => { /*empty*/ };

  public onChange = (_: any) => { /*empty*/ };

  // Modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash: TS6 — $event.target typed as EventTarget, cast added here (was '$event.target.value' binding)
  @HostListener('input', ['$event.target'])
  public _handleInput(target: EventTarget): void {
    let value = (target as HTMLInputElement).value;
    if (this._elementRef.nativeElement.type !== 'date') {
      const parsedValue = this.dateTimeParseFormats
        .map((format) => dayjs(value, format, true))
        .find((m) => m.isValid());

      if (parsedValue) {
        const formatted = parsedValue.format(this.dateTimeDisplayFormat);
        this._renderer.setProperty(this._elementRef.nativeElement, 'value', formatted);
        value = parsedValue.format(DATE_FORMAT_ISO);
        this._lastIsoValue = value;
      }
    }
    if (value === '') { value = null; }
    this.onChange(value);
  }

  public writeValue(value) {
    this._lastIsoValue = value;

    if (this._elementRef.nativeElement.type !== 'date') {
      const d = dayjs(value, PARSE_FORMATS, true);
      if (d.isValid()) {
        value = d.format(this.dateTimeDisplayFormat);
      }
    }
    const normalizedValue = value == null ? '' : value;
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
