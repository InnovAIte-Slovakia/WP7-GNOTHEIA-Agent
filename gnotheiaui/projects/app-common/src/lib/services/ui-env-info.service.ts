// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GdfBaseCofing } from '@gdf/ng-base/app-config';
import { AppConfig } from '@gjax/ng-core';
import { Uri } from '@gjax/uri';
import { Observable } from 'rxjs';
import { share } from 'rxjs/operators';

export interface IUiEnvInfo {
  'api.incident.report'?: string;
  sessionTimeoutMinutes: number;
  sessionTimeoutMinutesCritical: number;
  lang: string;
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class UiEnvInfoService {
  private uiEnvInfo$: Observable<IUiEnvInfo>;

  config: GdfBaseCofing;

  public isLoaded = false;

  constructor(private http: HttpClient, appConfig: AppConfig) {
    this.config = appConfig.get<GdfBaseCofing>();
  }

  getUiEnvInfo() {
    return this.uiEnvInfo$;
  }

  public loadUiEnvInfo(): Observable<IUiEnvInfo> {
    if (this.uiEnvInfo$) {
      return this.uiEnvInfo$;
    }

    const url = Uri.resolveUiCtx(`/assets/config/config-${this.config.production ? 'production' : 'dev'}.json`);

    return this.uiEnvInfo$ = this.http.get<IUiEnvInfo>(url).pipe(share());
  }
}
