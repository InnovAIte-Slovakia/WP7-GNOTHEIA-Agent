import { Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from './translate.service';

@Pipe({
  name: 'format', pure: true,
  standalone: false
})
export class FormatPipe implements PipeTransform {

  constructor(private i18n: TranslateService) { }

  public transform(value: any, ...args: any[]): any {
    return this.i18n.format(value, args && args[0], ...(args ? args.slice(1) : []));
  }
}
