

import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-add-heading',
  templateUrl: './heading.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class AddHeadingComponent {

  type = 'add';

  @Input() titleCode: string;
  @Input() labelCode: string;
  @Input() token: string;
  @Input() link: string | any[];
  @Input() readOnly = false;

  noBorder = false;
  // eslint-disable-next-line @angular-eslint/no-input-rename
  @Input('noBorder') set _noBorder(noBorder: boolean | '') {
    this.noBorder = noBorder === '' || noBorder;
  }

}
