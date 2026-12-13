// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { context, propagation, SpanKind, SpanStatusCode, trace } from '@opentelemetry/api';
import { Observable } from 'rxjs';
import { finalize, tap } from 'rxjs/operators';
import { SpanService } from './span.service';

const IGNORE_URLS: ReadonlyArray<string | RegExp> = [
  '/api/v1/incident/report',
  /\/auth\/realms\//,
];

@Injectable()
export class TracingHttpInterceptor implements HttpInterceptor {

  private readonly tracer = trace.getTracer('app.common', '0');
  private readonly spanService = inject(SpanService);

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (IGNORE_URLS.some((pattern) => typeof pattern === 'string' ? req.url.includes(pattern) : pattern.test(req.url))) {
      return next.handle(req);
    }

    const parentContext = trace.setSpan(context.active(), this.spanService.pageSpan);
    const span = this.tracer.startSpan(`HTTP ${req.method}`, {
      kind: SpanKind.CLIENT,
      attributes: {
        'http.request.method': req.method,
        'url.full': req.urlWithParams,
      },
    }, parentContext);

    const traceHeaders: Record<string, string> = {};
    propagation.inject(trace.setSpan(parentContext, span), traceHeaders);
    const tracedRequest = req.clone({ setHeaders: traceHeaders });

    return next.handle(tracedRequest).pipe(
      tap({
        next: (event) => {
          if (event instanceof HttpResponse) {
            span.setAttribute('http.response.status_code', event.status);
            if (event.status >= 400) {
              span.setStatus({ code: SpanStatusCode.ERROR });
            }
          }
        },
        error: (error) => {
          span.recordException(error as Error);
          span.setStatus({ code: SpanStatusCode.ERROR, message: error?.message });
        },
      }),
      finalize(() => span.end()),
    );
  }
}
