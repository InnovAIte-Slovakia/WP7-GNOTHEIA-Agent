// Generated/modified by AI opencode, used model litellm/glm-5.3

import { appCommonEnvironment } from 'projects/app-common/src/environments/environment';
import { IAppEnv } from 'projects/app-common/src/environments/environment.common';
import * as uiBuildInfoData from './buildInfo.json';

export const appPortalBaseEnvironment: IAppEnv = {
  ...appCommonEnvironment,
  svcCtxPrefix: '/gnotheia-pp/svc',
  uiCtxPrefix: '/gnotheia-agent/ui',
  uiBuildInfo: (uiBuildInfoData as any).default || uiBuildInfoData,
  ctxPrefixesToConfigKey: {
    '/corebl': 'api.core.bl',
  },
};
