import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';
import { PolyContextDetailPageComponent } from './poly-context-detail-page.component';


@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: PolyContextDetailPageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    PolyContextDetailPageComponent
  ],
  providers: [],
  exports: []
})
export class PolyContextDetailPageModule { }
