import { Pipe, PipeTransform } from '@angular/core';
import { uncamelcase } from '@app/common/util/string-util';

@Pipe({
  name: 'uncamelcase', pure: true,
  standalone: false
})
export class UncamelcasePipe implements PipeTransform {

  constructor() {
    //
  }

  public transform(value: string): any {
    if (!value) { return value; }
    return uncamelcase(value);
  }
}
