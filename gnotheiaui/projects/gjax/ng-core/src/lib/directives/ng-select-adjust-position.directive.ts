import { Directive, Inject, InjectionToken } from '@angular/core';
import { NgSelectComponent } from '@ng-select/ng-select';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Observable } from 'rxjs';
import { filter } from 'rxjs/operators';

export const NG_SELECT_ADJUST_POSITION = new InjectionToken<Observable<void>>('ng-select-adjust-position');

@UntilDestroy()
@Directive({
  selector: 'ng-select[ngSelectAdjustPosition]',
  standalone: false
})
export class NgSelectAdjustPositionDirective {

  // nedavam optional nech hned vidim kde je problem
  constructor(ngSelectComponent: NgSelectComponent, @Inject(NG_SELECT_ADJUST_POSITION) /*@Optional()*/ adjustPosition$: Observable<void>) {
    adjustPosition$
      .pipe(
        filter(() => ngSelectComponent.isOpen()),
        untilDestroyed(this)
      )
      .subscribe(() => ngSelectComponent.dropdownPanel()?.adjustPosition());
  }


}
