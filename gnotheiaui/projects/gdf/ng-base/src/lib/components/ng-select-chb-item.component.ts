import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'ng-select-chb-item',
  templateUrl: './ng-select-chb-item.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})

export class NgSelectChbItemComponent {
  @Input() selected: boolean;
}

