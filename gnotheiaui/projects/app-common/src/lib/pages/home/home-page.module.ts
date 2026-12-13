import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';

// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/qwen3.8-flash-next
import { WorkflowStateBadgeCellComponent } from '../poly-context/_inc/poly-context-columns';
import { HomePageComponent } from './home-page.component';

@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: HomePageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    HomePageComponent,
    WorkflowStateBadgeCellComponent
  ],
  providers: [
  ],
  exports: []
})
export class HomePageModule { }
