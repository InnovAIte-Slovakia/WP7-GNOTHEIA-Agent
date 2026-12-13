import { Pipe, PipeTransform } from '@angular/core';
import dayjs from 'dayjs';


const DATE_ISO = 'YYYY-MM-DD';

@Pipe({
  name: 'toValidDate', pure: true,
  standalone: false
})
export class ToValidDatePipe implements PipeTransform {

  public transform(value: any, ...args: any[]): Date {
    let valDayjs: dayjs.Dayjs;
    if (!value || !(valDayjs = dayjs(value, DATE_ISO, true)).isValid()) { return null; }
    return valDayjs.toDate();
  }
}
