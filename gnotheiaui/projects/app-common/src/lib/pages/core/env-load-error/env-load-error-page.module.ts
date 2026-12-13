import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { PublicLayoutModule } from '@app/common/layout/public-layout';
import { EnvLoadErrorPageComponent } from './env-load-error-page.component';


@NgModule({
  imports: [
    AppCommonModule,
    PublicLayoutModule,
    RouterModule.forChild([{ path: '', component: EnvLoadErrorPageComponent }])
  ],
  declarations: [EnvLoadErrorPageComponent],
  exports: [EnvLoadErrorPageComponent]
})
export class EnvLoadErrorPageModule { }
