import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';

import { EnumSubjectPageComponent } from './enum-subject-page.component';

@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: EnumSubjectPageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    EnumSubjectPageComponent
  ],
  providers: [
  ],
  exports: []
})
export class EnumSubjectPageModule { }
