import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';

import { EnumRiskPageComponent } from './enum-risk-page.component';

@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: EnumRiskPageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    EnumRiskPageComponent
  ],
  providers: [
  ],
  exports: []
})
export class EnumRiskPageModule { }
