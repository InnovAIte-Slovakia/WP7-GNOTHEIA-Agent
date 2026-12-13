import { Pipe, PipeTransform } from '@angular/core';
import { formatPhoneNumber } from '../util/format-phone-number';

@Pipe({
  name: 'phoneNumber', pure: true,
  standalone: false
})
export class PhoneNumberPipe implements PipeTransform {

  public transform(value: any, ...args: any[]): any {
    if (!value) { return value; }

    return formatPhoneNumber(value);
  }
}
