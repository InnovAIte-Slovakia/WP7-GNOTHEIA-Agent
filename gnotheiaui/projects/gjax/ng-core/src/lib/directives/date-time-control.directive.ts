import {
  Directive,
  ElementRef,
  EventEmitter,
  Host,
  Input,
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
// import { Subject } from 'rxjs';

const DATETIME_ISO = 'YYYY-MM-DD[T]HH:mm:ss';

/**
 * Directive for <input> element to display Date picker
 */
@Directive({
  selector: '[dateTimeControl]',
  standalone: false
})
export class DateTimeControlDirective extends BsDatepickerDirective implements OnInit {

  @Output() public change = new EventEmitter(); // eslint-disable-line  @angular-eslint/no-output-native

  @Input() endOfDay = false;

  constructor(
    private model: NgModel,
    config: BsDatepickerConfig,
    private elementRefCustom: ElementRef,
    private rendererCustom: Renderer2,
    viewContainerRef: ViewContainerRef,
    cis: ComponentLoaderFactory,
    @Optional() @Host() @SkipSelf() protected parent: ControlContainer,
    private uaService: UAService
  ) {
    super(config, elementRefCustom, rendererCustom, viewContainerRef, cis);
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
    this.updateBsValue(this.model.value);
    this._subs.push(
      this.bsValueChange.subscribe(($event) => this.updateDate($event)),
      this.model.valueChanges.subscribe((value) => this.updateBsValue(value))
    );
    super.show();
  }

  private updateDate(evt) {
    let newVal = '';
    if (evt) {
      let newValDjs = dayjs(evt);
      const withTimepicker = !!this._config?.withTimepicker;
      if (this.endOfDay) {
        newValDjs = newValDjs.endOf('day');
      } else if (!withTimepicker) {
        newValDjs = newValDjs.startOf('day');
      }
      if (!this.endOfDay && this.minDate && newValDjs.isSame(this.minDate, 'date')) {
        newValDjs = dayjs(this.minDate);
      }
      newVal = newValDjs.format(DATETIME_ISO);
    }

    if (this.model.value === newVal) { return; }
    this.model.control.patchValue(newVal, { emitEvent: true });
    this.change.emit(newVal);
  }

  private updateBsValue(value) {
    if (!dayjs(value, DATETIME_ISO, true).isValid()) { return; }

    const valueMoment = dayjs(value, DATETIME_ISO);
    if (this._bsValue && valueMoment.isSame(this._bsValue, 'day')) {
      return;
    }
    this.bsValue = valueMoment.toDate();
  }
}
