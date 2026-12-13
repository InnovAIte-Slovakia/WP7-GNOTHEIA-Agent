// Modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash: package import rewrites for ng22 hop 4 (ag-grid 36 rename, openng toastr, gjax tree fork,
// canonical ngx-bootstrap import)
import { AgGridModule } from 'ag-grid-angular';
import { ClientSideRowModelModule } from 'ag-grid-community';
import { ModuleRegistry } from 'ag-grid-community';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { ModuleWithProviders, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DialogService, NgCoreModule } from '@gjax/ng-core';
import { NG_TRANSLATE_DICTIONARY, NgTranslateModule } from '@gjax/ng-translate';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { PopoverModule } from 'ngx-bootstrap/popover';
import { TimepickerModule } from 'ngx-bootstrap/timepicker';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { ControlContainerForNgContent } from './components/control-container-for-ng-content';
import { FieldChbComponent } from './components/field-chb.component';
import { FieldRadioComponent } from './components/field-radio.component';
import { AgGridComponent } from './components/grid/ag-grid.component';
import { FormEditorMemoryStoreDirective } from './components/grid/form-editor-memory-store.directive';
import { FormEditorRestStoreDirective } from './components/grid/form-editor-rest-store.directive';
import { FormEditorComponent } from './components/grid/form-editor.component';
import { GridRestStoreDirective } from './components/grid/grid-rest-store.directive';
import { DatePagerComponent } from './components/grid/pager/date-pager.component';
import { GridPagerComponent } from './components/grid/pager/grid-pager.component';
import { MonthPagerComponent } from './components/grid/pager/month-pager.component';
import { DialogWithCancelFooterComponent } from './components/modal/dialog-with-cancel-footer.component';
import { ErrorDialogBodyComponent } from './components/modal/error-dialog-body.component';
import { ErrorDialogFooterComponent } from './components/modal/error-dialog-footer.component';
import { MessageDialogBodyComponent } from './components/modal/message-dialog-body.component';
import { MessageDialogFooterComponent } from './components/modal/message-dialog-footer.component';
import { ModalComponent } from './components/modal/modal.component';
import { NgSelectChbItemComponent } from './components/ng-select-chb-item.component';
import { TabComponent } from './components/tab.component';
import { TabsComponent } from './components/tabs.component';
import { TextChbComponent } from './components/text-chb.component';
import { TextComponent } from './components/text.component';
import { UploadBtnComponent } from './components/upload-btn.component';
import { UploadInputGroupComponent } from './components/upload-input-group.component';
import { IfTokenDirective } from './directives';
import { BytesControlDirective } from './directives/bytes.directive';
import { DurationControlDirective } from './directives/duration.directive';
import { EnumServerSearchDirective } from './directives/enum-server-search.directive';
import { IbanValueAccessorDirective } from './directives/iban-value-accessor.directive';
import { ModalComponentRefDirective } from './directives/modal.directive';
import { NullableCheckboxControlValueAccessorDirective } from './directives/nullable-checbox-value-accessor.directive';
import { NumberMaskValueAccessorDirective } from './directives/number-mask-value-accessor.directive';
import { PercentMaskValueAccessorDirective } from './directives/percent-mask-value-accessor.directive';
import { PhoneControlDirective } from './directives/phone-control.directive';
import { TranslateControlDirective } from './directives/translate.directive';
import { TrimPscOnMaskDirective } from './directives/trim-psc-on-mask.directive';
import { IbanValidator } from './directives/validators/iban.validator';
import { MaxCharsValidator } from './directives/validators/max-chars.validator';
import { MinCharsValidator } from './directives/validators/min-chars.validator';
import { EmailMultiValidator } from './directives/validators/multi-emails.validator';
import { MobileNumberMultiValidator } from './directives/validators/multi-mobile-number.validator';
import { ValidNumberPlacesValidator } from './directives/validators/number-places.validator';
import { PhoneValidator } from './directives/validators/phone.validator';
import { PscValidator } from './directives/validators/psc.validator';
import { RcValidator } from './directives/validators/rc.validator';
import { dictionaries } from './i18n/dictionaries';
import { CasePipe } from './pipes/case.pipe';
import { IbanSpacesPipe } from './pipes/iban-spaces.pipe';
import { MapArrayPipe } from './pipes/map-array.pipe';
import { PhoneNumberPipe } from './pipes/phone-number.pipe';
import { PscPipe } from './pipes/psc.pipe';
import { ToValidDateTimePipe } from './pipes/to-valid-date-tipme.pipe';
import { ToValidDatePipe } from './pipes/to-valid-date.pipe';
import { DialogServiceAdapter } from './services/dialog-service-adapter';

ModuleRegistry.registerModules([ClientSideRowModelModule]);

const MODULES = [
  AgGridModule,
  DragDropModule
];

const COMPONENTS = [
  AgGridComponent,
  FormEditorComponent,
  GridPagerComponent,
  DatePagerComponent,
  MonthPagerComponent,
  ControlContainerForNgContent,
  DialogWithCancelFooterComponent,
  ErrorDialogBodyComponent,
  ErrorDialogFooterComponent,
  MessageDialogBodyComponent,
  MessageDialogFooterComponent,
  ModalComponent,
  FieldChbComponent,
  FieldRadioComponent,
  TextComponent,
  TextChbComponent,
  UploadInputGroupComponent,
  UploadBtnComponent,
  TabsComponent,
  TabComponent,
  NgSelectChbItemComponent
];

const VALIDATORS = [
  PscValidator,
  RcValidator,
  MinCharsValidator,
  MaxCharsValidator,
  ValidNumberPlacesValidator,
  PhoneValidator,
  IbanValidator,
  EmailMultiValidator,
  MobileNumberMultiValidator,
];

const DIRECTIVES = [
  ...VALIDATORS,
  ModalComponentRefDirective,
  IfTokenDirective,
  GridRestStoreDirective,
  FormEditorRestStoreDirective,
  FormEditorMemoryStoreDirective,
  EnumServerSearchDirective,
  NumberMaskValueAccessorDirective,
  PercentMaskValueAccessorDirective,
  IbanValueAccessorDirective,
  PhoneControlDirective,
  BytesControlDirective,
  TrimPscOnMaskDirective,
  NullableCheckboxControlValueAccessorDirective,
  DurationControlDirective,
  TranslateControlDirective,
];

const PIPES = [
  CasePipe,
  MapArrayPipe,
  IbanSpacesPipe,
  PhoneNumberPipe,
  PscPipe,
  ToValidDatePipe,
  ToValidDateTimePipe,
];

@NgModule({
  declarations: [
    ...COMPONENTS,
    ...DIRECTIVES,
    ...PIPES,
  ],
  imports: [
    ...MODULES,
    CommonModule,
    NgCoreModule,
    NgTranslateModule,
    BsDropdownModule,
    BsDatepickerModule,
    TooltipModule,
    FormsModule,
    NgSelectModule,
    RouterModule,
    TimepickerModule,
    PopoverModule
  ],
  exports: [
    ...MODULES,
    ...COMPONENTS,
    ...DIRECTIVES,
    ...PIPES,
  ]
})
export class NgBaseModule {
  static forRoot(): ModuleWithProviders<NgBaseModule> {
    return {
      ngModule: NgBaseModule,
      providers: [
        {
          provide: NG_TRANSLATE_DICTIONARY,
          useValue: { dictionaries },
          multi: true
        },
        {
          provide: DialogService,
          useClass: DialogServiceAdapter
        }
      ]
    };
  }
}
