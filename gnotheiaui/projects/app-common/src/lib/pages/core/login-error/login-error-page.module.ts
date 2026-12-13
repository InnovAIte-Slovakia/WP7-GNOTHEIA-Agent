import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { PublicLayoutModule } from '@app/common/layout/public-layout';
import { LoginErrorPageComponent } from './login-error-page.component';


@NgModule({
  imports: [
    AppCommonModule,
    PublicLayoutModule,
    RouterModule.forChild([{ path: '', component: LoginErrorPageComponent }])
  ],
  declarations: [LoginErrorPageComponent],
  exports: [LoginErrorPageComponent]
})
export class LoginErrorPageModule { }
