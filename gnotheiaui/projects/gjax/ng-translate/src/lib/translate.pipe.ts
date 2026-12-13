import { Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from './translate.service';

@Pipe({
  name: 'translate', pure: true,
  standalone: false
})
export class TranslatePipe implements PipeTransform {

  constructor(private i18n: TranslateService) { }

  public transform(value: string, args: any[] = []): any {
    return value && this.i18n.translate(value, ...args);
  }
}
