import {
  Directive,
  ElementRef,
  EventEmitter,
  Host,
  Inject,
  OnInit,
  Optional,
  Output,
  Renderer2,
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

const DATE_ISO = 'YYYY-MM-01';

/**
 * Directive for <input> element to display Date picker
 */
@Directive({
  selector: '[dateMonthYearControl]',
  standalone: false
})
export class DateMonthYearControlDirective extends BsDatepickerDirective implements OnInit {

  @Output() public change = new EventEmitter(); // eslint-disable-line  @angular-eslint/no-output-native

  constructor(
    private model: NgModel,
    config: BsDatepickerConfig,
    private elementRefCustom: ElementRef,
    private rendererCustom: Renderer2,
    _viewContainerRef: ViewContainerRef,
    cis: ComponentLoaderFactory,
    @Optional() @Inject(DATE_VALUE_ACCESSOR_CONFIG) conf: IDateValueAccessorConfig,
    @Optional() @Host() @SkipSelf() protected parent: ControlContainer,
    private uaService: UAService
  ) {
    super(config, elementRefCustom, rendererCustom, _viewContainerRef, cis);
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

  // BsDatepickerComponent component relevant methods

  public override show() {
    // subs are clean on hide
    this._subs.push(
      this.bsValueChange.subscribe(($event) => this.updateDate($event)),
      this.model.valueChanges.subscribe((value) => this.updateBsValue(value)),
      this.onShown.subscribe((value) => this.onMonthShow(value))
    );
    super.show();
  }

  private onMonthShow(container) {
    container.monthSelectHandler = (event: any): void => {
      container._store.dispatch(container._actions.select(event.date));
    };
    container.setViewMode('month');
  }

  private updateDate(evt) {
    const newVal = evt ? dayjs(evt).format(DATE_ISO) : '';

    if (this.model.value === newVal) { return; }

    // input.value = newVal;
    this.model.control.patchValue(newVal, { emitEvent: true });
    this.change.emit(newVal);
  }

  private updateBsValue(value) {
    if (!dayjs(value, DATE_ISO, true).isValid()) { return; }

    const valueMoment = dayjs(value);
    if (this._bsValue && valueMoment.isSame(this._bsValue, 'day')) {
      return;
    }
    this.bsValue = valueMoment.toDate();
  }
}
