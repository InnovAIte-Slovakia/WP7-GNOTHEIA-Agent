// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { AgRendererComponent } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

let ID = 0;

@Component({
  templateUrl: './chb-cell.component.html',
  styleUrls: ['./chb-cell.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class ChbCellComponent implements AgRendererComponent {
  public value: boolean;

  @Input() editable = false;
  @Input() disabled = false;

  props: ICellRendererParams;

  agInit(props: ICellRendererParams & { editable?: boolean; disabled?: boolean }): void { // editable must be set in cell definition - rendererParams
    this.props = props;
    this.editable = props.editable;
    this.disabled = props.disabled;
  }

  refresh(params: any): boolean {
    return true;
  }

  id = `chb_cell_${ID++}`;

  afterGuiAttached?(params?: any): void {/* */ }

  change(event: Event) {
    if (!this.editable) { return; }

    const checked = (event.target as HTMLInputElement).checked;
    const colId = this.props.column.getColId();
    this.props.node.setDataValue(colId, checked);
  }
}

