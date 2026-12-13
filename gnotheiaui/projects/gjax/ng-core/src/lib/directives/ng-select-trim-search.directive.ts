import { Directive, Input, OnChanges } from '@angular/core';
import { NgOption, NgSelectComponent } from '@ng-select/ng-select';
import { UntilDestroy } from '@ngneat/until-destroy';
import { Diacritics } from '../diacritic';

@UntilDestroy()
@Directive({
  selector: 'ng-select',
  standalone: false
})
export class NgSelectTrimSearchDirective implements OnChanges {
  // AR: not registering in NgCoreModule, to be able to turn on by project (by adding this to declarations)

  @Input() searchFn: any;

  constructor(private ngSelectComponent: NgSelectComponent) {
    ngSelectComponent.searchFn = this.defaultSearchFn;
  }

  ngOnChanges(): void {
    if (this.searchFn) {
      this.ngSelectComponent.searchFn = (search: string, opt: NgOption) => this.searchFn(search.trim(), opt);
    } else {
      this.ngSelectComponent.searchFn = this.defaultSearchFn;
    }
  }

  // similiar to ng-select/src/ng-select/lib/items-list.ts + trim
  // but need to
  private defaultSearchFn = (search: string, optionValue) => {
    const opt = this.ngSelectComponent.itemsList.findItem(optionValue);
    const label = Diacritics.removeDiacriticalMarks(opt.label).toLocaleLowerCase();
    search = Diacritics.removeDiacriticalMarks(search).toLocaleLowerCase().trim();
    return label.indexOf(search) > -1;
  };
}
