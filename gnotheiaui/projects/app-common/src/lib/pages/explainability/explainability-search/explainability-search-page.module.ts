import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { canDeactivateFn } from '@gjax/ng-core';
import {
  ContentCellComponent, DetailCellComponent, ProductBadgeCellComponent, StateBadgeCellComponent, VersionBadgeCellComponent
} from '../_inc/explainability-columns';

import { ExplainabilitySearchPageComponent } from './explainability-search-page.component';

// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model deepseek-v4.1-flash
@NgModule({
  imports: [
    AppCommonModule,
    RouterModule.forChild([{ path: '', component: ExplainabilitySearchPageComponent, canDeactivate: [canDeactivateFn] }])
  ],
  declarations: [
    ExplainabilitySearchPageComponent,
    ContentCellComponent,
    ProductBadgeCellComponent,
    DetailCellComponent,
    StateBadgeCellComponent,
    VersionBadgeCellComponent,
  ],
  providers: [
  ],
  exports: []
})
export class ExplainabilitySearchPageModule { }
