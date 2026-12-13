import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';
import { ActionsCellComponent, CodePillCellComponent, ContentCellComponent, GroupBadgeCellComponent, StateBadgeCellComponent } from '../_inc/hitl-reason-columns';

import { HitlReasonSearchPageComponent } from './hitl-reason-search-page.component';

@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: HitlReasonSearchPageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/qwen3.8-flash-next
  declarations: [
    HitlReasonSearchPageComponent,
    ContentCellComponent,
    CodePillCellComponent,
    GroupBadgeCellComponent,
    StateBadgeCellComponent,
    ActionsCellComponent,
  ],
  providers: [
  ],
  exports: []
})
export class HitlReasonSearchPageModule { }
