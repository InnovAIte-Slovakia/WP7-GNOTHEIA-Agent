// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgModule, inject, provideAppInitializer } from '@angular/core';
import { AppConfig } from '@gjax/ng-core';
import { ZoneContextManager } from '@opentelemetry/context-zone';
import { W3CTraceContextPropagator } from '@opentelemetry/core';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { resourceFromAttributes } from '@opentelemetry/resources';
import { BatchSpanProcessor, ConsoleSpanExporter, ParentBasedSampler, SimpleSpanProcessor, TraceIdRatioBasedSampler } from '@opentelemetry/sdk-trace-base';
import { WebTracerProvider } from '@opentelemetry/sdk-trace-web';
import { IAppEnv } from '../environments/environment.common';
import { TracingHttpInterceptor } from './services/tracing-http.interceptor';

function clampProbability(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.min(1, Math.max(0, value));
}

function resolveExporterUrl(url: string): string {
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(url)) {
    return url;
  }
  const path = url.startsWith('/') ? url : `/${url}`;
  return `${window.location.origin}${path}`;
}

export function initializeTracing(appConfig: AppConfig): void {
  const env = appConfig.get<IAppEnv>();
  const tracing = env.tracing;
  if (!tracing.enabled) {
    return;
  }

  const exporter = tracing.console
    ? new ConsoleSpanExporter()
    : new OTLPTraceExporter({ url: resolveExporterUrl(tracing.exporterUrl) });

  const provider = new WebTracerProvider({
    resource: resourceFromAttributes({
      'service.name': tracing.serviceName,
      'service.version': env.uiBuildInfo.buildNumber,
      'deployment.environment': tracing.environment || env.uiBuildInfo.suffix,
      project: tracing.project,
    }),
    sampler: new ParentBasedSampler({
      root: new TraceIdRatioBasedSampler(clampProbability(tracing.samplingProbability)),
    }),
    spanProcessors: [
      env.production ? new BatchSpanProcessor(exporter) : new SimpleSpanProcessor(exporter),
    ],
  });

  provider.register({
    contextManager: new ZoneContextManager(),
    propagator: new W3CTraceContextPropagator(),
  });
}

@NgModule({
  providers: [
    provideAppInitializer(() => initializeTracing(inject(AppConfig))),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TracingHttpInterceptor,
      multi: true,
    },
  ],
})
export class TracingModule { }
