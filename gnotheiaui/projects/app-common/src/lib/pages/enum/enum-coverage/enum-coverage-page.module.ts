import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';

import { EnumCoveragePageComponent } from './enum-coverage-page.component';

@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: EnumCoveragePageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    EnumCoveragePageComponent
  ],
  providers: [
  ],
  exports: []
})
export class EnumCoveragePageModule { }
