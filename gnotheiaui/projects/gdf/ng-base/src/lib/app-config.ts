import { IAppConfig } from '@gjax/ng-core';

export interface GdfBaseCofing extends IAppConfig {
  defaultLang: string;
  supportedLangs: string[];
  uiBuildInfo: {
    committerDate: string;
    buildNumber: string;
    suffix: string;
    revision: string;
  };
  blEnvInfoUrl: string;
  ctxPrefixesToConfigKey: { [key: string]: string };
}
