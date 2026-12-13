// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { ChangeDetectionStrategy, Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { MenuDataItem, MenuDataItemMixed, MenuItemClickCode } from './menu-interfaces';


@UntilDestroy()
@Component({
  selector: 'menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class MenuComponent {

  @Output() itemClick = new EventEmitter<MenuItemClickCode>();

  itemsInternal: MenuDataItemMixed[];
  @Input() set items(items: MenuDataItem[]) {
    this.itemsInternal = items as MenuDataItemMixed[];
  }

  @HostBinding('class.d-contents') dContents = true;

}
