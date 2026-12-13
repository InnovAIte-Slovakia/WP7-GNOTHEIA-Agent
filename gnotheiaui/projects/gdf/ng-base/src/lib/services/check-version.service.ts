// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
// canonical ngx-bootstrap import)
import { HttpClient, HttpContext } from '@angular/common/http';
import { Inject, Injectable, InjectionToken } from '@angular/core';
import { NO_GUI_BLOCKING, UserError } from '@gjax/ng-core';
import { TranslateService } from '@gjax/ng-translate';
import { ToastrService } from '@openng/ngx-toastr';
import { firstValueFrom } from 'rxjs';
import { ErrorService } from '../services/error.service';


export interface CheckVersionConfig { url: string, buildNumber: string | number, timeout: number, errorAsToast?: boolean }
export const CHECK_VERSION_CONFIG = new InjectionToken<CheckVersionConfig>('check-version-config');

@Injectable({ providedIn: 'root' })
export class CheckVersionService {

  private timoutRef: any;

  constructor(private http: HttpClient, private errSvc: ErrorService, protected toastr: ToastrService, private i18n: TranslateService,
    @Inject(CHECK_VERSION_CONFIG) private checkVersionConfig: CheckVersionConfig) {
  }

  public startChecking() {
    if (this.timoutRef) { clearTimeout(this.timoutRef); }
    this.setNextCheck();
    return { stop: () => clearTimeout(this.timoutRef) };
  }

  private async checkGuiCurrentVersion() {
    try {
      const isOk = await this.checkVersion(false);
      if (!isOk) {
        await firstValueFrom(this.toastr.warning(this.i18n.translate('newVersionMsg2'), null, { disableTimeOut: true }).onHidden);
        return;
      }
    } catch (e) {
      const msg = this.i18n.translate('versionCheckFailed');
      if (this.checkVersionConfig.errorAsToast) {
        this.toastr.error(msg);
      } else {
        await firstValueFrom(this.errSvc.onError(new UserError(msg, e as Error)).closeValue$);
      }
    }
    this.setNextCheck();
  }

  private setNextCheck() {
    this.timoutRef = setTimeout(() => this.checkGuiCurrentVersion(), this.checkVersionConfig.timeout);
  }

  public async checkVersion(blocking) {
    let context = new HttpContext();
    if (!blocking) {
      context = context.set(NO_GUI_BLOCKING, true);
    }
    const { buildNumber } = await firstValueFrom(this.http.get<{ buildNumber: string | number }>(`${this.checkVersionConfig.url}?cb=${Math.round(Math.random() * 1000000)}`, {
      context
    }));
    return buildNumber == this.checkVersionConfig.buildNumber;
  }
}
