// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { AgRendererComponent } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  templateUrl: './cell-with-title.component.html',
  styleUrls: ['./cell-with-title.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class CellWithTitleComponent implements AgRendererComponent {

  public value: string;
  agInit({ value, valueFormatted }: ICellRendererParams): void {
    this.value = valueFormatted || value;
  }

  refresh(params: any): boolean { return true; }
  afterGuiAttached?(params?: any): void {/* */ }

}

