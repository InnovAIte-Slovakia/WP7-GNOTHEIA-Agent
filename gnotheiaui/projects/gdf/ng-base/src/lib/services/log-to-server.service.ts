import { Injectable, inject } from '@angular/core';
import { AppError, EnvInfoService } from '@gjax/ng-core';
import { TranslateService } from '@gjax/ng-translate';
import { Store } from '@ngrx/store';
import { mapValues } from 'lodash-es';

@Injectable()
export abstract class LogToServerService {

  private i18n = inject(TranslateService);
  protected envInfoService = inject(EnvInfoService);

  public abstract logToServer(err: AppError, store: Store): Promise<any>;

  protected async createContentForLog(err: AppError, store: Store, noDetails?: boolean) {
    const state = await new Promise((resolve) => store.subscribe(resolve));
    const error = err.serialize(this.envInfoService.buildInfo.full);

    const details = mapValues(err.getStackAdditionalDetilAsFiles(), (val, key) => key.endsWith('json') ? JSON.parse(val) : val);

    return { // trying to give some reasonable alphabetic order, cause it is display in that
      [`err${err.id}__error_serialized`]: error,
      [`err${err.id}__error_messages`]: err.userErrorStack.map((e) => this.getMessage(e)),
      ...(noDetails ? {} : details),
      redux_state: state
    } as any;

  }

  private getMessage(appError: AppError) {
    return appError.isMessageCode ? this.i18n.translate(appError.message, ...appError.messageCodeParams) : appError.message;
  }

  // impl may optionally provide traceId of the current page
  public getTraceId = (): string => { return null; };
}
