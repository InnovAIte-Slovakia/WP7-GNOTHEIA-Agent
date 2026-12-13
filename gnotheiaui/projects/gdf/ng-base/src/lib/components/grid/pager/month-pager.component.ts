import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import dayjs from 'dayjs';
import { max, min } from 'lodash-es';
import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker';

const MODEL_FORMAT = 'YYYY-MM';

export interface DatePaging {
  firstDate: string; currentDate: string; lastDate: string;
}

@Component({
  selector: 'month-pager',
  styleUrls: ['./month-pager.component.scss'],
  templateUrl: './month-pager.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class MonthPagerComponent implements OnChanges {

  @Input() currentDate: string;
  @Input() currentDateDate: Date;
  @Input() firstDate: string;
  @Input() lastDate: string;

  @Input() btnClass = 'btn btn-primary btn-icon btn-icon-sm';
  @Input() hideFirstLast = false;
  @Input() datePicker = false;

  prevDate: string;
  nextDate: string;
  bsConfigBase: Partial<BsDatepickerConfig> = { allowedPositions: ['bottom'], adaptivePosition: false, minMode: 'month' };
  bsConfig = this.bsConfigBase;

  currentDateFormatted: string;
  prevDateFormatted: string;
  nextDateFormatted: string;
  firstDateFormatted: string;
  lastDateFormatted: string;


  @Output() readonly dateChange = new EventEmitter<string>();

  bsValueChange(date: Date) {
    const formatted = dayjs(date).format(MODEL_FORMAT);
    if (formatted != this.currentDate) {
      this.dateChange.emit(formatted);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ('currentDate' in changes) {
      this.prevDate = max([this.firstDate, dayjs(this.currentDate).add(-1, 'month').format(MODEL_FORMAT)]);
      this.nextDate = min([this.lastDate, dayjs(this.currentDate).add(1, 'month').format(MODEL_FORMAT)]);
      this.currentDateDate = dayjs(this.currentDate, MODEL_FORMAT).toDate();

      this.currentDateFormatted = dayjs(this.currentDate, MODEL_FORMAT).format('MMM YYYY');
      this.prevDateFormatted = dayjs(this.prevDate, MODEL_FORMAT).format('MMM YYYY');
      this.nextDateFormatted = dayjs(this.nextDate, MODEL_FORMAT).format('MMM YYYY');
    }

    if ('firstDate' in changes) {
      this.firstDateFormatted = dayjs(this.firstDate, MODEL_FORMAT).format('MMM YYYY');
    }
    if ('lastDate' in changes) {
      this.lastDateFormatted = dayjs(this.lastDate, MODEL_FORMAT).format('MMM YYYY');
    }

    if ('firstDate' in changes || 'lastDate' in changes) {
      this.bsConfig = { ...this.bsConfigBase, minDate: dayjs(this.firstDate).toDate(), maxDate: dayjs(this.lastDate).toDate(), };
    } else {
      this.bsConfig = this.bsConfigBase;
    }
  }

}

