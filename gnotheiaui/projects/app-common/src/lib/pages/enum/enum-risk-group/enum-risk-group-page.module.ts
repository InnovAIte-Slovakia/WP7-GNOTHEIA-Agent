import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';

import { EnumRiskGroupPageComponent } from './enum-risk-group-page.component';

@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: EnumRiskGroupPageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    EnumRiskGroupPageComponent
  ],
  providers: [
  ],
  exports: []
})
export class EnumRiskGroupPageModule { }
