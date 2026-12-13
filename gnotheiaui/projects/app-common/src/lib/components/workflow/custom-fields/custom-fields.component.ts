// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Component, Input, SkipSelf, ChangeDetectionStrategy } from '@angular/core';
import { ControlContainer } from '@angular/forms';
import { Columns } from '@gdf/ng-base/components/grid/ag-grid.component';
import { CustomField } from './custom-fields-util';

@Component({
  selector: 'app-custom-fields',
  styleUrls: ['./custom-fields.component.scss'],
  templateUrl: './custom-fields.component.html',
  viewProviders: [{
    provide: ControlContainer,
    useFactory: (controlContainer: ControlContainer) => controlContainer,
    deps: [[new SkipSelf(), ControlContainer]],
  }],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})

export class CustomFieldsComponent {

  @Input() disabled = false;
  @Input({ required: true }) protected customFieldsList: CustomField[] = [];

  protected multiContactPickerColumns: Columns = [
    { field: 'code', label: 'code', sortable: false },
    { field: 'name', label: 'name', sortable: false, flex: 1 },
  ];

}
