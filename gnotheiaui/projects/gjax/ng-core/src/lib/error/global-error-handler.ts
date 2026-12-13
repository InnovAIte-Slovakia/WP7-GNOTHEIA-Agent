import { ApplicationInitStatus, ErrorHandler, Injector, Type } from '@angular/core';
import { TranslateService } from '@gjax/ng-translate';

import { AppConfig } from '../app-config';
import { AppError, InternalError } from './classes';

import { escape } from 'lodash-es';
import { EnvInfoService } from '../services/env-info.service';

export abstract class GlobalErrorHandler implements ErrorHandler {
  constructor(protected injector: Injector) {
    window.onerror = (message, source, lineno, colno, error) => {
      if (!error) {
        error = new Error(message as string);
      }
      this.handleError(error);
    };
  }

  public hasGlobalError = false;

  private applicationInitStatus: ApplicationInitStatus;
  protected envInfoService: EnvInfoService;
  protected i18n: TranslateService;
  protected defaultLangFallback = 'en'; // lang to be used if app was not loaded yet (and lang not set)

  public handleError(error) {
    this.hasGlobalError = true;
    this.applicationInitStatus = this.injector.get(ApplicationInitStatus);
    this.envInfoService = this.injector.get<EnvInfoService>(EnvInfoService as Type<EnvInfoService>);
    this.i18n = this.injector.get(TranslateService);
    const config = this.injector.get(AppConfig).get();
    if (!this.applicationInitStatus.done) {
      this.i18n.lang = config.defaultLang || this.defaultLangFallback;
    }

    const appError = (error instanceof AppError) ? error : AppError.toAppError(error);
    const wrapperError = new InternalError('Error caught in GlobalErrorHandler', appError, true);

    const buildInfo = this.envInfoService.isLoaded ? this.envInfoService.buildInfo.full : null;
    wrapperError.logToConsole(buildInfo, 'GlobalErrorHandler::handleError');
    if (!this.applicationInitStatus.done) {
      this.displayStaticError(wrapperError);
    } else {
      this.displayError(wrapperError);
    }
  }

  public abstract displayError(appError: AppError);

  protected displayStaticError(error: AppError) {

    let html = `<h1>${this.i18n.translate('unexpectedErrorWhileLoadingApplication')}</h1>`;
    if (error.cause?.isUser) {
      const { isMessageCode, message, messageCodeParams } = error.cause;
      html += `<p>${escape(isMessageCode ? this.i18n.translate(message, ...messageCodeParams) : message)}</p>`;
    }
    html += `<h2>${this.i18n.translate('errorReport')}</h2>`;
    const buildInfo = this.envInfoService.isLoaded ? this.envInfoService.buildInfo.full : 'N/A';
    html += `<pre>${escape(error.serialize(buildInfo))}</pre>`;
    document.body.innerHTML = html;
  }

}
