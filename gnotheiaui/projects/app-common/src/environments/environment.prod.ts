// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { appCommonEnvironmentBase, IAppCommonEnv } from './environment.common';

export const appCommonEnvironment: IAppCommonEnv = {
  ...appCommonEnvironmentBase,
  isLocal: false,
  production: true,
  errRetryDelays: [0, 300, 1000],
  ccidRetryDelays: [0, 300, 1000],
  tracing: {
    ...appCommonEnvironmentBase.tracing,
    enabled: true,
    // Empty value falls back to uiBuildInfo.suffix, which CI stamps per deployment.
    environment: '',
    samplingProbability: 0.1,
    console: false,
  },
};
