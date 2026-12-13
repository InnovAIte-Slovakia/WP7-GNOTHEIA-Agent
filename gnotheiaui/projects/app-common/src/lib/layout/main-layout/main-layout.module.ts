// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { NgModule } from '@angular/core';

import { AppCommonModule } from '@app/common/app-common.module';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { MainLayoutComponent } from './main-layout.component';

import { ResizerComponent } from '../resizer/resizer.component';
import { MenuComponent } from './menu.component';

@NgModule({
  imports: [AppCommonModule, TooltipModule],
  declarations: [MainLayoutComponent, ResizerComponent, MenuComponent],
  exports: [MainLayoutComponent]
})
export class MainLayoutModule { }
