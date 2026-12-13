// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Provider } from '@angular/core';
import { ExtraOptions, NoPreloading, ROUTER_CONFIGURATION } from '@angular/router';
import { InternalError, UserError } from '@gjax/ng-core';
import { CheckVersionService } from '../services/check-version.service';
import { ErrorService } from '../services/error.service';


export const ROOTER_CONFIG: ExtraOptions = {
  useHash: false,
  preloadingStrategy: NoPreloading,
  // scrollPositionRestoration: 'enabled', // AR: nema vyznam pre nas, funguje na scroll body
  onSameUrlNavigation: 'reload'
};


export const ROUTER_CONFIGURATION_PROVIDER: Provider = {
  provide: ROUTER_CONFIGURATION,
  useFactory: (errSvc: ErrorService, checkVersion: CheckVersionService) => ({
    ...ROOTER_CONFIG,
    errorHandler: (err) => {
      // if we have error in loading module, maybe it's because of new application version
      // check it, to display user correct error
      // (same code for dialogs in wnd)
      checkVersion.checkVersion(true)
        .catch((e) => {
          console.error('check version failed', e);
          throw err; // throw orig err
        })
        .then((isOk) => {
          throw (isOk ? new InternalError('Unexpected error while navigation', err) : new UserError('newVersionMsg', true, null, true));
        })
        .catch((e) => errSvc.onError(e));
    }
  }),
  deps: [ErrorService, CheckVersionService]
};



