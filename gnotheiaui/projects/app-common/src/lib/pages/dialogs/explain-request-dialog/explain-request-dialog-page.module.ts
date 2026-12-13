import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';
import { ExplainRequestDialogPageComponent } from './explain-request-dialog-page.component';


@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: ExplainRequestDialogPageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    ExplainRequestDialogPageComponent
  ],
  providers: [],
  exports: []
})
export class ExplainRequestDialogPageModule { }
