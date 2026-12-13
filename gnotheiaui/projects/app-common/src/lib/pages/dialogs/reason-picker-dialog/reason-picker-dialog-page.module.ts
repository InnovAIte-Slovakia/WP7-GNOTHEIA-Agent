import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';
import { ReasonPickerDialogPageComponent } from './reason-picker-dialog-page.component';

// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: ReasonPickerDialogPageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    ReasonPickerDialogPageComponent
  ],
  providers: [],
  exports: []
})
export class ReasonPickerDialogPageModule { }