import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';
import { HitlReasonDetailPageComponent } from './hitl-reason-detail-page.component';

@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: HitlReasonDetailPageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    HitlReasonDetailPageComponent,
  ],
  providers: [],
  exports: []
})
export class HitlReasonDetailPageModule { }
