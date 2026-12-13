// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { appCommonEnvironmentBase, IAppCommonEnv } from './environment.common';

export const appCommonEnvironment: IAppCommonEnv = {
  ...appCommonEnvironmentBase,
  isLocal: true,
  production: false,
  errRetryDelays: [500],
  ccidRetryDelays: [500],
  tracing: {
    ...appCommonEnvironmentBase.tracing,
    enabled: true,
    environment: 'development',
    samplingProbability: 1,
    console: true,
  },
};

