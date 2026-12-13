import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'entries',
  standalone: false
})
export class EntriesPipe implements PipeTransform {
  public transform(value: any, args: any[] = null): Array<[string, any]> {
    return value ? Object.entries(value) : [];
  }
}
