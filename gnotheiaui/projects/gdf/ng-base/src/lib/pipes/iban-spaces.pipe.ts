import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ibanSpaces', pure: true,
  standalone: false
})
export class IbanSpacesPipe implements PipeTransform {

  public transform(value: any, ...args: any[]): any {
    if (!value) { return value; }

    return value.split('').map((char, ix) => (ix !== 0 && ix % 4 === 0) ? ` ${char}` : char).join('');
  }
}
