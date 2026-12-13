import { NgModule } from '@angular/core';
import { AppCommonModule } from '@app/common/app-common.module';
import { PublicLayoutComponent } from './public-layout.component';


@NgModule({
  imports: [AppCommonModule],
  declarations: [PublicLayoutComponent],
  exports: [PublicLayoutComponent]
})
export class PublicLayoutModule { }
