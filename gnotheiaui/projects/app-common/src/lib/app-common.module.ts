// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { CommonModule as NgCommonModule } from '@angular/common';
import { ModuleWithProviders, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AG_GRID_COMMUNITY_MODULES } from '@gdf/ng-base/ag-grid/ag-grid-modules';
import { NgBaseModule } from '@gdf/ng-base/ng-base.module';
import { ModuleRegistry } from 'ag-grid-community';
import { NgCoreModule } from '@gjax/ng-core';
import { NgTranslateModule } from '@gjax/ng-translate';
import { NgSelectModule } from '@ng-select/ng-select';
import { BarChart, GaugeChart, LineChart, PieChart, ScatterChart } from 'echarts/charts';
import {
  DataZoomComponent,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  MarkPointComponent,
  TitleComponent,
  ToolboxComponent,
  TooltipComponent,
} from 'echarts/components';
import * as echarts from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { NgxEchartsModule } from 'ngx-echarts';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { ChartComponent } from './components/chart/chart.component';
import { CodeEditorComponent } from './components/code-editor.component';
import { DocPreviewComponent } from './components/doc-preview.component';
import { EditButtonsComponent } from './components/edit-buttons.component';
import { FieldGlobalSearchComponent } from './components/field/field-global-search.component';
import { FileUploaderModule } from './components/file-uploader/file-uploader-page.module';
import { BadgeCellComponent } from './components/grid/badge-cell.component';
import { CellWithActionButtonsComponent } from './components/grid/cell-action-buttons.component';
import { CellButtonRendererComponent } from './components/grid/cell-button.component';
import { CellWithTitleComponent } from './components/grid/cell-with-title.component';
import { ChbCellComponent } from './components/grid/chb-cell.component';
import { DateCellComponent } from './components/grid/date-cell.component';
import { DateRelativeCellComponent } from './components/grid/date-relative-cell.component';
import { DetailLinkCellComponent } from './components/grid/detail-link-cell.component';
import { DocPreviewCellComponent } from './components/grid/doc-preview-cell.component';
import { EvalReportCellComponent } from './components/grid/eval-report-cell.component';
import { FileDetailCellComponent } from './components/grid/file-detail-cell.component';
import { GridDetailWrapperComponent } from './components/grid/grid-detail-wrapper.component';
import { LinkCellComponent } from './components/grid/link-cell.component';
import { NumberCellEditorComponent } from './components/grid/number-cell-editor.component';
import { QuickDetailCellComponent } from './components/grid/quick-detail-cell.component';
import { AddHeadingComponent } from './components/heading/add-heading.component';
import { EditHeadingComponent } from './components/heading/edit-heading.component';
import { ListEditorComponent } from './components/list-editor.component';
import { NotificationComponent } from './components/notification/notification.component';
import { Range2DatetimeComponent } from './components/range2-datetime.component';
import { Range2Component, RangeBsDaterangepickerDirective } from './components/range2.component';
import { ValidationMessagesComponent } from './components/validation-messages.component';
import { ActionButtonsComponent } from './components/workflow/action-buttons.component';
import { CustomFieldsComponent } from './components/workflow/custom-fields/custom-fields.component';
import { DateControlPlacementDirective } from './directives/date-control-placement.directive';
import { IfRoleDirective } from './directives/if-role.directive';
import { KeepGridHeightDirective } from './directives/keep-grid-height.directive';
import { NgModelStandaloneDirective } from './directives/ng-model-standalone.directive';
import { NgSelectMultipleConfigDirective } from './directives/ng-select-multiple-config.directive';
import { PageComponent } from './layout/page/page.component';
import { UncamelcasePipe } from './pipes/uncamelcase.pipe';

echarts.use([
  BarChart,
  LineChart,
  PieChart,
  ScatterChart,
  GaugeChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  DataZoomComponent,
  ToolboxComponent,
  TitleComponent,
  MarkLineComponent,
  MarkPointComponent,
  CanvasRenderer,
]);


// Register the curated ag-grid 36 community modules used by the workspace.
ModuleRegistry.registerModules(AG_GRID_COMMUNITY_MODULES);

const MODULES = [
  NgCoreModule,
  NgBaseModule,
  NgTranslateModule,
  //
  NgCommonModule,
  FormsModule,
  ReactiveFormsModule,
  RouterModule,
  NgSelectModule,
  BsDropdownModule,
  CollapseModule,
  NgxEchartsModule.forRoot({ echarts }),
  BsDatepickerModule,
  NgxMaskDirective, NgxMaskPipe,
  FileUploaderModule,
];

const COMPONENTS = [
  ValidationMessagesComponent,
  PageComponent,
  BadgeCellComponent,
  ChbCellComponent,
  CellWithTitleComponent,
  DateCellComponent,
  DetailLinkCellComponent,
  DocPreviewCellComponent,
  EvalReportCellComponent,
  LinkCellComponent,
  Range2Component,
  Range2DatetimeComponent,
  NumberCellEditorComponent,
  FieldGlobalSearchComponent,
  NotificationComponent,
  EditHeadingComponent,
  AddHeadingComponent,
  EditButtonsComponent,
  GridDetailWrapperComponent,
  ActionButtonsComponent,
  CellWithActionButtonsComponent,
  CellButtonRendererComponent,
  CustomFieldsComponent,
  CodeEditorComponent,
  DocPreviewComponent,
  ListEditorComponent,
  ChartComponent,
  QuickDetailCellComponent,
  DateRelativeCellComponent,
  FileDetailCellComponent,
];

const VALIDATORS = [];

const DIRECTIVES = [
  IfRoleDirective,
  DateControlPlacementDirective,
  RangeBsDaterangepickerDirective,
  NgModelStandaloneDirective,
  NgSelectMultipleConfigDirective,
  KeepGridHeightDirective,
];

const PIPES = [
  UncamelcasePipe,
];

@NgModule({
  imports: [
    ...MODULES
  ],
  declarations: [
    ...COMPONENTS,
    ...DIRECTIVES,
    ...VALIDATORS,
    ...PIPES
  ],
  exports: [
    ...MODULES,
    ...COMPONENTS,
    ...DIRECTIVES,
    ...VALIDATORS,
    ...PIPES,
  ],
  providers: [] // asi staci v roote
})
export class AppCommonModule {

  static forRoot(): ModuleWithProviders<AppCommonModule> {
    return {
      ngModule: AppCommonModule,
      providers: [provideNgxMask()] // NumberMaskValueAccessorDirective uses this providers
    };
  }
}
