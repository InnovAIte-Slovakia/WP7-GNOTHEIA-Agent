import { ChangeDetectionStrategy, Component, Directive, Input, ViewChild, inject } from '@angular/core';
import { ControlContainer, NgForm, NgModel } from '@angular/forms';
import { ValidationService } from '@gjax/ng-core';
import { TranslateService } from '@gjax/ng-translate';
import { UntilDestroy } from '@ngneat/until-destroy';
import dayjs from 'dayjs';
import { BsDatepickerConfig, BsDaterangepickerConfig, BsDaterangepickerDirective } from 'ngx-bootstrap/datepicker';
import { DATETIME_MODEL_FORMAT } from '../util/consts';

@Directive({
  selector: '[rangeDaterangepicker]', exportAs: 'rangeDaterangepicker',
  standalone: false
})
export class RangeBsDaterangepickerDirective extends BsDaterangepickerDirective {

}

@UntilDestroy()
@Component({
  selector: 'range2-datetime',
  templateUrl: './range2-datetime.component.html',
  styleUrls: ['./range2-datetime.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ValidationService],
  viewProviders: [{ provide: ControlContainer, useExisting: NgForm }],
  standalone: false
})
export class Range2DatetimeComponent {

  private i18n = inject(TranslateService);
  private validationService = inject(ValidationService);

  @Input() nameFrom: string;
  @Input() nameTo: string;
  @Input() titleFrom = '';
  @Input() titleTo = '';
  @Input() disabled = false;
  @Input() requiredFrom = false;
  @Input() requiredTo = false;

  @Input() placeholderFrom: string = this.i18n.translate('from');
  @Input() placeholderTo: string = this.i18n.translate('to');
  @Input() htmlId: string;
  @Input() public sm = false;
  @Input() rangePickerDisabled = false;
  @Input() minDate: Date;
  @Input() maxDate: Date;

  @ViewChild('from', { read: NgModel }) fromModel: NgModel;
  @ViewChild('to', { read: NgModel }) toModel: NgModel;

  @ViewChild(RangeBsDaterangepickerDirective) bsRangePicker: RangeBsDaterangepickerDirective;

  @Input() rangePickerPlacement: 'top' | 'bottom' | 'left' | 'right' = 'right'; // right because of usage in left menu

  @Input() set rangePickerAdaptivePosition(adaptivePosition) {
    this.bsConfigRange = { ...this.bsConfigRange, adaptivePosition };
  }

  @Input() set showTodayButton(showTodayButton) {
    this.bsConfig = { ...this.bsConfig, showTodayButton };
  }

  bsConfig = <BsDatepickerConfig>{
    showTodayButton: true,
    todayPosition: 'custom',
    showClearButton: true,
    clearPosition: 'custom',
    todayButtonLabel: this.i18n.translate('today'),
    clearButtonLabel: this.i18n.translate('clear'),
  };

  bsConfigRange = <BsDaterangepickerConfig>{
    ...this.bsConfig,
    adaptivePosition: false,
  };

  get hasError(): boolean { // TODO: nie getter!!
    if (!this.fromModel) { return false; }
    const form = this.fromModel.formDirective;

    const errFrom = !this.fromModel.valid && !this.fromModel.disabled
      && (!!form && !!form.submitted || this.fromModel.touched || this.fromModel.dirty);
    const errTo = !this.toModel.valid && !this.toModel.disabled
      && (!!form && !!form.submitted || this.toModel.touched || this.toModel.dirty);

    return errFrom || errTo;
  }

  get errorMessage() {
    if (!this.fromModel) { return false; }
    const messages = Object.entries(this.fromModel.errors || {})
      .concat(Object.entries(this.toModel.errors || {}))
      .reduce((arr: string[], [prop, val]) => {
        arr.push(this.validationService.getValidatorErrorMessage(prop, val));
        return arr;
      }, []);

    return messages[0]; // we display only first (if it exists)
  }

  bsValueChange(values: (Date | undefined)[] | undefined) {
    if (!values) { return; }
    const from = values?.[0] && dayjs(values?.[0]).format(DATETIME_MODEL_FORMAT);
    if (from && from != this.fromModel.value) {
      this.fromModel.control.setValue(dayjs(from).year() == 9999 ? null : from);
    }
    const to = values?.[1] && dayjs(values?.[1]).format(DATETIME_MODEL_FORMAT);
    if (to && to != this.toModel.value) {
      this.toModel.control.setValue(dayjs(to).year() == 9999 ? null : to);
    }

    this.bsRangePicker && (this.bsRangePicker.bsValue = null); // clear for next pick
  }


}

