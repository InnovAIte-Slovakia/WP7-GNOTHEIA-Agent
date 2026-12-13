// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { AgRendererComponent } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  templateUrl: './cell-action-buttons.component.html',
  styleUrls: ['./cell-action-buttons.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class CellWithActionButtonsComponent implements AgRendererComponent {

  props: ICellRendererParams;

  @Input() disabled = false;
  @Input() meta: any;
  @Output() actionClick = new EventEmitter<any>();

  agInit(props: ICellRendererParams & { disabled?: boolean, meta?: any }): void {
    this.props = props;
    this.disabled = props.disabled;
    this.meta = props.meta;
  }

  refresh(params: any): boolean { return true; }

  afterGuiAttached?(params?: any): void {/* */ }

}

