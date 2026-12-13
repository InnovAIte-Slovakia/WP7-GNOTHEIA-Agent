import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';
import { RuleDetailPageComponent } from './rule-detail-page.component';

@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: RuleDetailPageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    RuleDetailPageComponent,
  ],
  providers: [],
  exports: []
})
export class RuleDetailPageModule { }
