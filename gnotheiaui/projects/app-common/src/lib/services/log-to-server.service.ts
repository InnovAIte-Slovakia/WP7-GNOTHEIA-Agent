// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { HttpClient, HttpContext, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { LogToServerService } from '@gdf/ng-base/services/log-to-server.service';
import { AppError, HttpError, NO_GUI_BLOCKING, NO_JSON_SCHEMA_VALIDATION } from '@gjax/ng-core';
import { Uri } from '@gjax/uri';
import { Store } from '@ngrx/store';
import { padStart } from 'lodash-es';
import { firstValueFrom } from 'rxjs';
import { SpanService } from './span.service';

@Injectable()
export class LogToServerServiceImpl extends LogToServerService {

  private http = inject(HttpClient);
  private spanService = inject(SpanService);

  public async logToServer(err: AppError, store: Store) {
    let body = await this.createContentForLog(err, store);
    const reportUrl = this.envInfoService.envInfo.ui['api.incident.report'];
    if (!reportUrl) {
      throw new Error('api.incident.report is not configured');
    }
    const url = Uri.setPath(Uri.strip(null, 'QUERY,FRAGMENT'), reportUrl); // prevent ctx resolve

    let traceparent: string;
    if (err instanceof HttpError && err.requestHeaders?.traceparent) {
      // reuse traceparent from faild SVC
      traceparent = err.requestHeaders.traceparent;
    } else {
      // build traceparent manually
      const ctx = this.spanService.pageSpan.spanContext();
      traceparent = `00-${ctx.traceId}-${ctx.spanId}-${padStart(ctx.traceFlags.toString(), 2, '0')}`;
    }

    const options = {
      context: new HttpContext().set(NO_JSON_SCHEMA_VALIDATION, true).set(NO_GUI_BLOCKING, true),
      headers: new HttpHeaders({ traceparent }) // this call is in trace config ignoreUrls - we build traceparent manually
    };

    try {
      return await firstValueFrom(this.http.post<any>(url, body, options));
    } catch (e) {
      if (e instanceof HttpError && e.statusCode == 413) {// TOO large
        body = await this.createContentForLog(err, store, true); // try without details
        body.README = 'LIMITED DETAIL!!!! 413 received when tried to send full details';
        return firstValueFrom(this.http.post<any>(url, body, options));
      }
      throw e;
    }
  }


}
