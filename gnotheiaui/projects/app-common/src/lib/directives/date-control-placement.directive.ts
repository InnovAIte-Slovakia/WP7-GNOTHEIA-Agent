import { Directive, Optional } from '@angular/core';
import { DateControlDirective, DateTimeControlDirective } from '@gjax/ng-core';
import { PageComponent } from '../layout/page/page.component';

@Directive({
  selector: '[dateTimeControl],[dateControl]',
  standalone: false
})
export class DateControlPlacementDirective {

  constructor(@Optional() page: PageComponent, @Optional() dt: DateTimeControlDirective, @Optional() d: DateControlDirective) {
    if (page && (dt || d)) {
      (dt || d).container = `#${page?.pageId} .scroll-area `;
    }
  }

}
