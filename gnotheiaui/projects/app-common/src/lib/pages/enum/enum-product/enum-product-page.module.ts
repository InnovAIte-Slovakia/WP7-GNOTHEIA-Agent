import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';

import { EnumProductPageComponent } from './enum-product-page.component';

@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: EnumProductPageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    EnumProductPageComponent
  ],
  providers: [
  ],
  exports: []
})
export class EnumProductPageModule { }
