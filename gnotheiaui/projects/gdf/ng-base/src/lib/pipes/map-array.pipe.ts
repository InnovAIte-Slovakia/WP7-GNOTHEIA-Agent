import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mapArray', pure: true,
  standalone: false
})
export class MapArrayPipe implements PipeTransform {

  public transform(value: any[], prop = 'name'): any {
    if (!value?.length) { return value; }
    return value.map((item) => item[prop]).filter(Boolean).join(', ');
  }
}
