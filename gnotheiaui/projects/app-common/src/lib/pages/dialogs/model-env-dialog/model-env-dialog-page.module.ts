import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';
import { ModelEnvDialogPageComponent } from './model-env-dialog-page.component';


// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: ModelEnvDialogPageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    ModelEnvDialogPageComponent
  ],
  providers: [],
  exports: []
})
export class ModelEnvDialogPageModule { }