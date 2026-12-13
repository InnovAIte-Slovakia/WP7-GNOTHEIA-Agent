import { AgRendererComponent } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  templateUrl: './file-detail-cell.component.html',
  styleUrls: ['./file-detail-cell.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class FileDetailCellComponent implements AgRendererComponent {
  data: any = {};

  // file extension chip in the meta line (prototype mini-tag)
  // Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
  get extension(): string {
    const fileName = this.data?.fileName || '';
    const idx = fileName.lastIndexOf('.');
    return idx > 0 && idx < fileName.length - 1 ? fileName.slice(idx + 1).toUpperCase() : '';
  }

  agInit(params: ICellRendererParams): void {
    this.data = params.data;
  }

  refresh(params: ICellRendererParams): boolean {
    this.data = params.data;
    return true;
  }
}
