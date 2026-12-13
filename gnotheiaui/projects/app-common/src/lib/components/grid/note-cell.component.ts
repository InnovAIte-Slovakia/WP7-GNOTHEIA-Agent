// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { AgRendererComponent } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  templateUrl: './note-cell.component.html',
  styleUrls: ['./note-cell.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class NoteCellComponent implements AgRendererComponent {

  public value: string;
  agInit({ value, valueFormatted }: ICellRendererParams): void {
    this.value = valueFormatted || value;
  }

  refresh(params: any): boolean { return true; }
  afterGuiAttached?(params?: any): void {/* */ }

}

