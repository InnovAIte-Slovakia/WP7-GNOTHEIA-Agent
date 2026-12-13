import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'case', pure: true,
  standalone: false
})
export class CasePipe implements PipeTransform {

  constructor() {
    //
  }

  public transform(value: string, _case: 'upper' | 'lower' | 'none'): any {
    if (!value) { return value; }
    switch (_case) {
      case 'lower': return value.toLocaleLowerCase();
      case 'upper': return value.toLocaleUpperCase();
    }
    return value;
  }
}
