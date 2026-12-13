import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';
import { TextInputDialogPageComponent } from './text-input-dialog-page.component';


@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: TextInputDialogPageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    TextInputDialogPageComponent
  ],
  providers: [],
  exports: []
})
export class TextInputDialogPageModule { }
