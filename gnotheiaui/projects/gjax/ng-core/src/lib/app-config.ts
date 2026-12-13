import { Inject, Injectable, InjectionToken } from '@angular/core';
import { Uri } from '@gjax/uri';

export interface IAppConfig {
  svcCtxPrefix: string;
  uiCtxPrefix: string;
  sessionTimeoutMinutes: number;
  sessionTimeoutMinutesCritical: number;
  /** Represetns state of angular build (development vs production). NOT ENVIRONMNET !!! */
  production: boolean;
  errRetryDelays: number[];
  ccidRetryDelays: number[];
  wrapHttp400AsWarning: boolean;
  defaultLang?: string;
}

export const APP_CONFIG_DATA = new InjectionToken<IAppConfig>('app-config-data');

@Injectable({ providedIn: 'root' })
export class AppConfig {
  constructor(@Inject(APP_CONFIG_DATA) private configData: IAppConfig) {
    Uri.config({
      CTX: configData.svcCtxPrefix,
      UI_CTX_PREFIX: configData.uiCtxPrefix,
      SVC_CTX_PREFIX: configData.svcCtxPrefix
    });
  }

  public get<T extends IAppConfig = IAppConfig>(): T {
    return this.configData as T;
  }
}
