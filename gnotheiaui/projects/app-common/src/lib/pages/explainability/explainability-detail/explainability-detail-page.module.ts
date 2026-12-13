import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';
import { ExplainabilityDetailPageComponent } from './explainability-detail-page.component';

@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: ExplainabilityDetailPageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    ExplainabilityDetailPageComponent,
  ],
  providers: [],
  exports: []
})
export class ExplainabilityDetailPageModule { }
