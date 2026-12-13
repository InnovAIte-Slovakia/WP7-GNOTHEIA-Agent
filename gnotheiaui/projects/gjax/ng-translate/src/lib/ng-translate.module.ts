import { CommonModule } from '@angular/common';
import { ModuleWithProviders, NgModule } from '@angular/core';
import { FormatPipe } from './format.pipe';
import { TranslatePipe } from './translate.pipe';
import { TranslateService } from './translate.service';

@NgModule({
  imports: [
    CommonModule
  ],
  declarations: [
    TranslatePipe,
    FormatPipe
  ],
  exports: [
    TranslatePipe,
    FormatPipe
  ]
})
export class NgTranslateModule {
  static forRoot(): ModuleWithProviders<NgTranslateModule> {
    return {
      ngModule: NgTranslateModule,
      providers: [
        TranslateService
      ]
    };
  }
}
