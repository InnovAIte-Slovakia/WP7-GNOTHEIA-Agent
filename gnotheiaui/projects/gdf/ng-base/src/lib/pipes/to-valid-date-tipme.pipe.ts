import { Pipe, PipeTransform } from '@angular/core';
import dayjs from 'dayjs';


const DATE_TIME_FORMATS = ['YYYY-MM-DD[T]HH:mm:ss', 'YYYY-MM-DD[T]HH:mm', 'YYYY-MM-DD[T]HH:mm:ss.SSS'];

@Pipe({
  name: 'toValidDateTime', pure: true,
  standalone: false
})
export class ToValidDateTimePipe implements PipeTransform {

  public transform(value: any, ...args: any[]): Date {
    let valDayjs: dayjs.Dayjs;
    if (!value || !(valDayjs = dayjs(value, DATE_TIME_FORMATS, true)).isValid()) { return null; }
    return valDayjs.toDate();
  }
}
