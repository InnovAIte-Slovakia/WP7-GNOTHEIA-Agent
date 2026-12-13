import { Pipe, PipeTransform } from '@angular/core';
import { formatPsc } from '../util/format-psc';

@Pipe({
  name: 'psc', pure: true,
  standalone: false
})
export class PscPipe implements PipeTransform {

  public transform(value: any, ...args: any[]): any {
    if (!value) { return value; }

    return formatPsc(value);
  }
}
