import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import dayjs from 'dayjs';
import { max, min } from 'lodash-es';
import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker';

export const DATE_MODEL_FORMAT = 'YYYY-MM-DD';

export interface DatePaging {
  firstDate: string; currentDate: string; lastDate: string;
}

@Component({
  selector: 'date-pager',
  styleUrls: ['./date-pager.component.scss'],
  templateUrl: './date-pager.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class DatePagerComponent implements OnChanges {

  @Input() currentDate: string;
  @Input() currentDateDate: Date;
  @Input() firstDate: string;
  @Input() lastDate: string;

  @Input() btnClass = 'btn btn-primary btn-icon btn-icon-sm';
  @Input() hideFirstLast = false;
  @Input() datePicker = false;

  prevDate: string;
  nextDate: string;
  bsConfigBase: Partial<BsDatepickerConfig> = { allowedPositions: ['bottom'], adaptivePosition: false };
  bsConfig = this.bsConfigBase;

  @Output() readonly dateChange = new EventEmitter<string>();

  bsValueChange(date: Date) {
    const formatted = dayjs(date).format(DATE_MODEL_FORMAT);
    if (formatted != this.currentDate) {
      this.dateChange.emit(formatted);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.prevDate = max([this.firstDate, dayjs(this.currentDate).add(-1, 'd').format(DATE_MODEL_FORMAT)]);
    this.nextDate = min([this.lastDate, dayjs(this.currentDate).add(1, 'd').format(DATE_MODEL_FORMAT)]);
    this.currentDateDate = dayjs(this.currentDate).toDate();

    if ('firstDate' in changes || 'lastDate' in changes) {
      this.bsConfig = { ...this.bsConfigBase, minDate: dayjs(this.firstDate).toDate(), maxDate: dayjs(this.lastDate).toDate() };
    } else {
      this.bsConfig = this.bsConfigBase;
    }
  }

}

