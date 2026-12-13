import {
  Directive,
  ElementRef,
  EventEmitter,
  Host,
  HostBinding,
  Inject,
  Input, OnChanges,
  OnInit,
  Optional,
  Output,
  Renderer2,
  SimpleChanges,
  SkipSelf,
  ViewContainerRef
} from '@angular/core';
import {
  ControlContainer, NgModel
} from '@angular/forms';
import dayjs from 'dayjs';
import { ComponentLoaderFactory } from 'ngx-bootstrap/component-loader';
import { BsDatepickerConfig, BsDatepickerDirective } from 'ngx-bootstrap/datepicker';
import { UAService } from '../services';
import { DATE_VALUE_ACCESSOR_CONFIG, IDateValueAccessorConfig } from './value-accessors';
// import { Subject } from 'rxjs';

const DATE_ISO = 'YYYY-MM-DD';

/**
 * Directive for <input> element to display Date picker
 */
@Directive({
  selector: '[dateControl]',
  standalone: false
})
export class DateControlDirective extends BsDatepickerDirective implements OnInit, OnChanges {

  @Output() public change = new EventEmitter(); // eslint-disable-line  @angular-eslint/no-output-native
  // <input readonly>, default value will be empty string (so empty string is considered to be true)
  @HostBinding('attr.readonly')
  @Input() public readonly: boolean | string;
  private get isReadonly(): boolean {
    return this.readonly === '' ? true : !!this.readonly;
  }

  private infinityDate: string; // date that will not to be set to dropdown

  constructor(
    private model: NgModel,
    config: BsDatepickerConfig,
    private elementRefCustom: ElementRef,
    private rendererCustom: Renderer2,
    viewContainerRef: ViewContainerRef,
    cis: ComponentLoaderFactory,
    @Optional() @Inject(DATE_VALUE_ACCESSOR_CONFIG) conf: IDateValueAccessorConfig,
    @Optional() @Host() @SkipSelf() protected parent: ControlContainer,
    private uaService: UAService
  ) {
    super(config, elementRefCustom, rendererCustom, viewContainerRef, cis);
    if (conf) {
      Object.assign(this, conf);
    }
  }

  public override ngOnInit() {
    if (this.uaService.isMobileOrTablet) {
      this.rendererCustom.setAttribute(this.elementRefCustom.nativeElement, 'type', 'date');
      // this.isDestroy$ = new Subject(); // otherwise we get an error
      return;
    }

    this.rendererCustom.setAttribute(this.elementRefCustom.nativeElement, 'autocomplete', 'off');
    super.ngOnInit();
  }

  public override ngOnChanges(changes: SimpleChanges): void {
    const { readonly, minDate, maxDate } = changes;
    if (readonly) {
      this.isOpen && this.hide(); // need to rerender dropdown
      if (this.isReadonly) {
        this.rendererCustom.setAttribute(this.elementRefCustom.nativeElement, 'readonly', '');
      } else {
        this.rendererCustom.removeAttribute(this.elementRefCustom.nativeElement, 'readonly');
      }
    }
    super.ngOnChanges(changes);

    if (!this.uaService.isMobileOrTablet) { return; }
    if (minDate) {
      this.rendererCustom.setAttribute(this.elementRefCustom.nativeElement, 'min', minDate.currentValue
        ? dayjs(minDate.currentValue).format(DATE_ISO) : '');
    }
    if (maxDate) {
      this.rendererCustom.setAttribute(this.elementRefCustom.nativeElement, 'max', maxDate.currentValue
        ? dayjs(maxDate.currentValue).format(DATE_ISO) : '');
    }
  }

  // BsDatepickerComponent component relevant methods

  public override show() {
    if (this.isReadonly) {
      return;
    }

    // subs are clean on hide
    this.updateBsValue(this.model.value);
    // subs are clean on hide (but there is a bug, on hide on outside click, this.hide is not called; but we should be ok with that)
    this._subs.push(
      this.bsValueChange.subscribe(($event) => this.updateDate($event)),
      this.model.valueChanges.subscribe((value) => this.updateBsValue(value)),
    );
    super.show();

    // prevent bluring input when clicking in calendar
    // which would make it temporary invalid until value is picked (eg. if reuired validation)
    const elem = (this as any)._datepickerRef.instance._element.nativeElement;
    this.rendererCustom.listen(elem, 'mousedown', (evt) => evt.preventDefault());
  }

  private updateDate(evt) {
    const newVal = evt ? dayjs(evt).format(DATE_ISO) : '';

    if (this.model.value === newVal) { return; }

    // input.value = newVal;
    this.model.control.patchValue(newVal, { emitEvent: true });
    this.change.emit(newVal);
  }

  private updateBsValue(value) {
    if (!dayjs(value, DATE_ISO, true).isValid()) {
      this._bsValue && (this._bsValue = null);
      return;
    }

    const valueMoment = dayjs(value, DATE_ISO);

    if (this.infinityDate && valueMoment.isSame(this.infinityDate, 'day')) {
      this._bsValue && (this._bsValue = null);
      return;
    }

    if (this._bsValue && valueMoment.isSame(this._bsValue, 'day')) {
      return;
    }

    this.bsValue = valueMoment.toDate();
  }
}

