// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { AgRendererComponent } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  templateUrl: './quick-detail-cell.component.html',
  styleUrls: ['./quick-detail-cell.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class QuickDetailCellComponent implements AgRendererComponent {

  data: any;

  agInit({ data, }: ICellRendererParams): void {
    this.data = data;
  }

  refresh(params: any): boolean { return true; }
  // afterGuiAttached?(params?: any): void {/* */ }

}

