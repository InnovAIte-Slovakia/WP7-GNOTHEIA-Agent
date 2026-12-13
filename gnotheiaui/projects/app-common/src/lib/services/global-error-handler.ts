import { Injectable, Injector } from '@angular/core';
import { ErrorService } from '@gdf/ng-base/services/error.service';
import { AppError, GlobalErrorHandler } from '@gjax/ng-core';
import { escape } from 'lodash-es';
import { appCommonEnvironment } from '../../environments/environment';

export const html = (strings: TemplateStringsArray, ...args: any[]) =>
  strings.reduce((ret, str, i) => `${ret}${Array.isArray(args[i - 1]) ? args[i - 1].join('') : escape(args[i - 1] == null ? '' : args[i - 1])}${str}`);


@Injectable()
export class GlobalErrorHandlerImpl extends GlobalErrorHandler {

  protected override defaultLangFallback = 'en'; // toto sa pouzije ak sa nepodarilo loadnut config, uz neriesim sk vs cs
  private _errService: ErrorService;

  constructor(injector: Injector) {
    super(injector);
  }

  public override handleError(error: any) {
    if (error.message?.includes('Uncaught (in promise): CollectorExporterError: sendBeacon - cannot send')) {
      // ignore error that occures when sending traces fail
      // TODO: remove when bug is fixws
      // https://github.com/open-telemetry/opentelemetry-js/issues/3489
      console.warn('GlobalErrorHandlerImpl - Ignoring error:', error);
      return;
    }
    return super.handleError(error);
  }

  public displayError(appError: AppError) {
    this.errService.onFatal(appError);
  }

  get errService(): ErrorService {
    if (!this._errService) {
      this._errService = this.injector.get(ErrorService);
    }
    return this._errService;
  }

  protected override displayStaticError(error: AppError) {

    const buildInfo = this.envInfoService.isLoaded ? this.envInfoService.buildInfo.full : 'N/A';

    let userMessage;
    if (error.cause?.isUser) {
      const { isMessageCode, message, messageCodeParams } = error.cause;
      userMessage = `<p>${escape(isMessageCode ? this.i18n.translate(message, ...messageCodeParams) : message)}</p>`;
    }

    const { isLocal } = appCommonEnvironment;
    document.body.innerHTML = html`
      <div class="d-flex align-items-center justify-content-center" style="min-height: 100%;">
        <div style="width: 1200px; border-radius: 5px; background-color: #fff; box-shadow: 0 2px 5px 1px #c5c6c8;">
          <div style="background: #005ca9; padding: 20px; border-top-left-radius: 5px; border-top-right-radius: 5px;">
            <img src="assets/images/logo-gnotheia.svg" width="150" height="auto">
          </div>
          <div style="padding: 20px;">
            <h2 style="font-size: 24px; line-height: 30px;font-weight: 500; margin-bottom:20px;color:#005ca9">
              ${this.i18n.translate('unexpectedErrorWhileLoadingApplication')}
            </h2>
            <div class="flex-grow-1" style="overflow:auto;">
              ${[userMessage]}
              ${isLocal ? [html`<h3 style="font-size: 18px; color:#005ca9; margin-top:30px">${this.i18n.translate('errorReport')}</h3>`] : []}
              ${isLocal ? [html`<pre>${error.serialize(buildInfo, true)}</pre>`] : []}
            </div>
          </div>
        </div>
      </div>
    `;
  }


}
