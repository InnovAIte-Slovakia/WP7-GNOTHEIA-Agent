
// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash

export interface ITracingConfig {
  /** Master switch. When false the OpenTelemetry module is not imported at all, so no spans are created or exported. */
  enabled: boolean;
  /** OTLP/HTTP traces endpoint. Relative paths are resolved against window.location.origin. */
  exporterUrl: string;
  /** OpenTelemetry service.name reported with every span. */
  serviceName: string;
  /** Value of the custom `project` resource attribute. */
  project: string;
  /** Value of `deployment.environment`. When empty, uiBuildInfo.suffix is used instead. */
  environment: string;
  /** Head-based sampling probability in the range 0..1. */
  samplingProbability: number;
  /** Mirror spans to the browser console. Debug only; never enable in production. */
  console: boolean;
}

export const appCommonEnvironmentBase = {
  // 'defaultLang' & 'supportedLangs' will be overriden in APP_INITIALIZER (lang-app-initializer) from uiEnvInfo,
  // but prefilling with real 'sk' value, if loading config fails, other string could cause errors
  defaultLang: 'en',
  supportedLangs: ['en'],
  sessionTimeoutMinutes: null, // we have this configuration in ENV info
  sessionTimeoutMinutesCritical: null,
  wrapHttp400AsWarning: true,
  tracing: {
    enabled: false,
    exporterUrl: '/v1/traces',
    serviceName: 'gnotheia-agent',
    project: 'gnotheia',
    environment: '',
    samplingProbability: 0,
    console: false,
  } as ITracingConfig,
};

type IAppCommonEnvBase = typeof appCommonEnvironmentBase;
export interface IAppCommonEnv extends IAppCommonEnvBase {
  /** Represetns state of angular build (development vs production). NOT ENVIRONMNET !!! */
  production: boolean,
  /** If true app is running locally - development (same as !production) */
  isLocal: boolean,
  errRetryDelays: number[],
  ccidRetryDelays: number[]
}

export interface IAppEnv extends IAppCommonEnv {
  svcCtxPrefix: string;
  uiCtxPrefix: string;
  uiBuildInfo: { buildNumber: string; suffix: string };
  ctxPrefixesToConfigKey: { [key: string]: string };
}

