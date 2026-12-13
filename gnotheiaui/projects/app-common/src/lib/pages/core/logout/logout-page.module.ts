import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { PublicLayoutModule } from '@app/common/layout/public-layout';
import { LogoutPageComponent } from './logout-page.component';


@NgModule({
  imports: [
    AppCommonModule,
    PublicLayoutModule,
    RouterModule.forChild([{ path: '', component: LogoutPageComponent }])
  ],
  declarations: [LogoutPageComponent],
  exports: [LogoutPageComponent]
})
export class LogoutPageModule { }
