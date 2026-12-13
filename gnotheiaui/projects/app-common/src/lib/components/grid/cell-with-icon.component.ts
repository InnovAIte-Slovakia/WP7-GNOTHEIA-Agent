// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { AgRendererComponent } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  templateUrl: './cell-with-icon.component.html',
  styleUrls: ['./cell-with-icon.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class CellWithIconComponent implements AgRendererComponent {

  title: string;
  icon: string;
  iconTitle: string;
  iconVisibility: string;

  agInit({ value, valueFormatted, icon = '', iconTitle = '' }: ICellRendererParams & { icon?: string, iconTitle?: string }): void {
    this.title = valueFormatted || value;
    this.icon = icon;
    this.iconTitle = iconTitle;
    this.iconVisibility = icon ? 'visible' : 'hidden';
  }

  refresh(params: any): boolean { return true; }
  // afterGuiAttached?(params?: any): void {/* */ }

}

