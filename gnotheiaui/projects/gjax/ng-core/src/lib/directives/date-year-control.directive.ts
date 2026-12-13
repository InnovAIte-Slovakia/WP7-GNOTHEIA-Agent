import {
  Directive,
  ElementRef,
  EventEmitter,
  Host,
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

const DATE_ISO = 'YYYY';

/**
 * Directive for <input> element to display Date picker
 */
@Directive({
  selector: '[dateYearControl]',
  standalone: false
})
export class DateYearControlDirective extends BsDatepickerDirective implements OnInit {

  @Output() public change = new EventEmitter(); // eslint-disable-line  @angular-eslint/no-output-native

  constructor(
    private model: NgModel,
    _config: BsDatepickerConfig,
    private elementRefCustom: ElementRef,
    private rendererCustom: Renderer2,
    _viewContainerRef: ViewContainerRef,
    cis: ComponentLoaderFactory,
    @Optional() @Host() @SkipSelf() protected parent: ControlContainer,
    private uaService: UAService
  ) {
    super({ ..._config, showWeekNumbers: false }, elementRefCustom, rendererCustom, _viewContainerRef, cis);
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
      this.onShown.subscribe((value) => this.onYearShow(value))
    );
    super.show();
  }

  private onYearShow(container) {
    container.yearSelectHandler = (event: any): void => {
      container._store.dispatch(container._actions.select(event.date));
    };
    container.setViewMode('year');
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
