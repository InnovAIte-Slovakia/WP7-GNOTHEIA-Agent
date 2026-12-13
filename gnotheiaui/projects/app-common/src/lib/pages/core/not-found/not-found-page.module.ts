import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@app/common/app-common.module';
import { PublicLayoutModule } from '@app/common/layout/public-layout';
import { NotFoundPageComponent } from './not-found-page.component';


@NgModule({
  imports: [
    AppCommonModule,
    PublicLayoutModule,
    RouterModule.forChild([{ path: '', component: NotFoundPageComponent }])
  ],
  declarations: [NotFoundPageComponent],
  exports: [NotFoundPageComponent]
})
export class NotFoundPageModule { }
