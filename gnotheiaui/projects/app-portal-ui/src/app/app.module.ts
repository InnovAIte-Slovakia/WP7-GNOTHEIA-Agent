// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppModuleBase } from '@app/common/app.module-base';
import { ROOTER_CONFIG, ROUTER_CONFIGURATION_PROVIDER } from '@gdf/ng-base/routing/routing-util';
import { environment } from '../environments/environment';
import { AppComponent } from './app.component';
import { ROUTES } from './app.routes';

@NgModule({
  bootstrap: [AppComponent],
  declarations: [AppComponent],
  imports: [
    AppModuleBase.forRoot(environment),
    RouterModule.forRoot(ROUTES, ROOTER_CONFIG),
  ],
  providers: [
    ROUTER_CONFIGURATION_PROVIDER
  ]
})
export class AppModule {
}
