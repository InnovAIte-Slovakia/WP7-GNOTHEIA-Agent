// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Injectable } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { ROOT_CONTEXT, Span, trace } from '@opentelemetry/api';


@Injectable({ providedIn: 'root' })
export class SpanService {

  // private _rootSpan: Span; // currently not used
  private _pageSpan: Span;

  constructor(router: Router) {
    this._pageSpan = this.tracer.startSpan('ROUTE <NONE>', {}, ROOT_CONTEXT);
    this._pageSpan.end();
    router.events.subscribe((data) => {
      if (data instanceof NavigationStart) {
        this._pageSpan = this.tracer.startSpan(`ROUTE ${data.url}`, { links: [{ context: this._pageSpan.spanContext() }] }, ROOT_CONTEXT);
        /*trace.setSpan(ROOT_CONTEXT, this.rootSpan)*/
        this._pageSpan.end();
      }
    });
  }

  // get rootSpan() {
  //   if (!this._rootSpan) {
  //     this._rootSpan = this.tracer.startSpan('ANGULAR APP ROOT', {}, ROOT_CONTEXT);
  //     this._rootSpan.end();
  //   }
  //   return this._rootSpan;
  // }

  get pageSpan() {
    return this._pageSpan;
  }

  private get tracer() {
    return trace.getTracerProvider().getTracer('app.common', '0');
  }
}
