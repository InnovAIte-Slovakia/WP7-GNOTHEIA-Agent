// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Directive, Input } from '@angular/core';
import { NgSelectComponent } from '@ng-select/ng-select';

// this directive is used to set defaults for closeOnSelect & hideSelected globally, if multiple=true on ng-select

@Directive({
  selector: 'ng-select[multiple]',
  standalone: false
})
export class NgSelectMultipleConfigDirective {

  @Input() set multiple(multiple: boolean) {
    if (multiple) {
      this.select.closeOnSelect.set(false);
      this.select.hideSelected.set(true);
    }
  }

  constructor(private select: NgSelectComponent) {
  }

}
