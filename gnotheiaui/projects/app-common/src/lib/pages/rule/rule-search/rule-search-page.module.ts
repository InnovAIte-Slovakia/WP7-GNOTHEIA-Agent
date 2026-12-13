import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';
import { ActionsCellComponent, ContentCellComponent, ProductBadgeCellComponent } from '../_inc/rule-columns';

import { RuleSearchPageComponent } from './rule-search-page.component';

@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: RuleSearchPageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    RuleSearchPageComponent,
    ContentCellComponent,
    ProductBadgeCellComponent,
    ActionsCellComponent,
  ],
  providers: [
  ],
  exports: []
})
export class RuleSearchPageModule { }
