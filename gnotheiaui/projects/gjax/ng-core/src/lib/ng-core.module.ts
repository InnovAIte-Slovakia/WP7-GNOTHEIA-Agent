import { CommonModule, DatePipe } from '@angular/common';
import { ModuleWithProviders, NgModule } from '@angular/core';
import { RouteReuseStrategy, RouterModule } from '@angular/router';

import { ExtraModuleInjector } from './extra-module-injector';
import { dictionaries } from './i18n/dictionaries';

import {
  DialogService, GuiBlockingService,
  HeartbeatService,
  UAService
} from './services';

// ===== directives =====
import {
  DateControlDirective,
  DateControlValueAccessorDirective,
  DateMonthYearControlDirective,
  DateMonthYearControlValueAccessorDirective,
  DateTimeControlDirective,
  DateTimeControlValueAccessorDirective,
  DateYearControlDirective,
  EnumNameDirective,
  FormValueDirective,
  FormValueReactiveDirective,
  IsInvalidStyleDirective,
  TypeaheadControlDirective,
  UppercaseDirective,
  ValidationMessagesDirective
} from './directives';


// ===== directives/validators =====
import {
  DateMonthYearValidator,
  DateValidator,
  DateYearValidator,
  EmailValidator,
  IntegerValidator,
  ItemValidator,
  MaxDateValidator,
  MaxValidator,
  MinDateValidator,
  MinValidator,
  UrlValidator,
  YearValidator
} from './directives/validators';

// ===== components =====
import {
  DialogComponent,
  ErrorDialogComponent,
  FieldComponent,
  GuiBlockerComponent,
  HeartbeatComponent,
  InvalidFeedbackComponent,
  OptionsComponent,
  PagerComponent
} from './components';

import { EntriesPipe } from './pipes';

import { NG_TRANSLATE_DICTIONARY, NgTranslateModule } from '@gjax/ng-translate';
import { ModalModule } from 'ngx-bootstrap/modal';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { NguiOverlayManager, NguiOverlayModule } from './components/overlay.module';
import { FieldControlPatchDirective } from './directives/field-control-patch.directive';
import { NgSelectAdjustPositionDirective } from './directives/ng-select-adjust-position.directive';
import { NgSelectAutoGrowDirective } from './directives/ng-select-auto-grow.directive';
import { DateTimeValidator } from './directives/validators/date-time.validator';
import { RequiredTrueValidator } from './directives/validators/required-true.validator';
import { TimeValidator } from './directives/validators/time.validator';
import { CustomRouteReuseStrategy } from './router/custom-route-reuse-strategy';

@NgModule({
  declarations: [
    // ===== app/directives =====
    DateControlDirective,
    DateMonthYearControlDirective,
    DateYearControlDirective,
    DateTimeControlDirective,
    TypeaheadControlDirective,
    DateControlValueAccessorDirective,
    DateTimeControlValueAccessorDirective,
    DateMonthYearControlValueAccessorDirective,
    UppercaseDirective,
    ValidationMessagesDirective,
    IsInvalidStyleDirective,
    FormValueDirective,
    FormValueReactiveDirective,
    EnumNameDirective,
    NgSelectAutoGrowDirective,
    NgSelectAdjustPositionDirective,
    FieldControlPatchDirective,
    // ===== app/components =====
    GuiBlockerComponent,
    DialogComponent,
    ErrorDialogComponent,
    FieldComponent,
    InvalidFeedbackComponent,
    OptionsComponent,
    HeartbeatComponent,
    PagerComponent,
    // ===== app/pipes =====
    EntriesPipe,
    // ===== app/directives/validation =====
    DateValidator,
    DateMonthYearValidator,
    DateYearValidator,
    DateTimeValidator,
    TimeValidator,
    YearValidator,
    MinValidator,
    MaxValidator,
    MinDateValidator,
    MaxDateValidator,
    IntegerValidator,
    EmailValidator,
    UrlValidator,
    ItemValidator,
    RequiredTrueValidator
  ],
  imports: [
    NgTranslateModule,
    // import only those modules, that we use
    CommonModule,
    ModalModule,
    TooltipModule,
    NguiOverlayModule,
    RouterModule
  ],
  exports: [
    // === declarations ===
    // ===== app/directives =====
    DateControlDirective,
    DateMonthYearControlDirective,
    DateYearControlDirective,
    DateTimeControlDirective,
    TypeaheadControlDirective,
    DateControlValueAccessorDirective,
    DateTimeControlValueAccessorDirective,
    DateMonthYearControlValueAccessorDirective,
    UppercaseDirective,
    ValidationMessagesDirective,
    IsInvalidStyleDirective,
    FormValueDirective,
    FormValueReactiveDirective,
    EnumNameDirective,
    NgSelectAutoGrowDirective,
    NgSelectAdjustPositionDirective,
    FieldControlPatchDirective,
    // ===== app/pipes =====
    EntriesPipe,
    // ===== app/directives/validation =====
    DateValidator,
    DateMonthYearValidator,
    DateYearValidator,
    DateTimeValidator,
    TimeValidator,
    YearValidator,
    MinValidator,
    MaxValidator,
    MinDateValidator,
    MaxDateValidator,
    IntegerValidator,
    EmailValidator,
    UrlValidator,
    ItemValidator,
    RequiredTrueValidator,
    // ===== app/components =====
    GuiBlockerComponent,
    DialogComponent,
    ErrorDialogComponent,
    FieldComponent,
    InvalidFeedbackComponent,
    OptionsComponent,
    HeartbeatComponent,
    PagerComponent
  ]
})
export class NgCoreModule {
  static forRoot(): ModuleWithProviders<NgCoreModule> {
    return {
      ngModule: NgCoreModule,
      providers: [
        DialogService,
        UAService,
        HeartbeatService,
        GuiBlockingService,
        DatePipe,
        NguiOverlayManager,
        ExtraModuleInjector,
        {
          provide: NG_TRANSLATE_DICTIONARY,
          useValue: { dictionaries },
          multi: true
        },
        {
          provide: RouteReuseStrategy,
          useClass: CustomRouteReuseStrategy
        }
      ]
    };
  }
}
