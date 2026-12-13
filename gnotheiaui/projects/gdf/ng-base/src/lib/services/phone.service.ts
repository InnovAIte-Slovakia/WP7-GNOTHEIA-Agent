import { Injectable } from '@angular/core';
import parsePhoneNumber, { CountryCode, isValidPhoneNumber } from 'libphonenumber-js';

@Injectable({ providedIn: 'root' })
export class PhoneService {

  public defaultCountry: CountryCode = 'SK'; // may be overriden if app needs other default country

  public isValid(value) {
    let valid = false;
    try {
      // parse will throw for invalid
      // const phone = parsePhoneNumber(value, 'SK'); // AR: tymto povolim zadat aj cislo bez SK country kodu, ale potom sa formatne nan
      valid = isValidPhoneNumber(value, 'SK');
    } catch (e) { /* */ }
    return valid;
  }

  public format(value: string) {
    return parsePhoneNumber(value, this.defaultCountry).formatInternational();
  }

  public toModelFormat(value: string) {
    return parsePhoneNumber(value, this.defaultCountry).format('E.164');
  }
}



