// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { AgRendererComponent } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  templateUrl: './link-cell.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class LinkCellComponent implements AgRendererComponent {

  url: string;
  value: string;
  newTab = false;
  queryParams?: any;

  agInit(props: ICellRendererParams & { url: string, newTab: boolean, queryParams: any }): void {
    this.url = props.url;
    this.value = props.value;
    this.newTab = props.newTab;
    this.queryParams = props.queryParams;
  }

  refresh(params: any): boolean { return true; }

}

