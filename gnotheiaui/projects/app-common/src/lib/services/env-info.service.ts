import { HttpClient } from '@angular/common/http';
import { Injectable, Optional } from '@angular/core';
import { Observable, combineLatest, of } from 'rxjs';
import { shareReplay, switchMap, tap } from 'rxjs/operators';

import { APP_ENV_INFO_LOADED } from '@app/common/store';
import { GdfBaseCofing } from '@gdf/ng-base/app-config';
import { IBlEnvInfo } from '@gdf/ng-base/interfaces';
import { AppConfig, EnvInfoService, IAppConfig, IBuildInfo, IEnvInfo } from '@gjax/ng-core';
import { Uri } from '@gjax/uri';
import { Store } from '@ngrx/store';
import { IAppEnv } from '../../environments/environment.common';
import { IUiEnvInfo, UiEnvInfoService } from './ui-env-info.service';

const NA = 'N/A';

interface IUpmBuildInfo {
  committerDate: string; buildNumber: string; suffix: string; revision: string;
}

export interface IAppBlEnvInfo extends IBlEnvInfo {
  profile: string;
}

declare module '@gjax/ng-core' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface EnvInfoService<Config extends IAppConfig = IAppConfig> {
    hasRole(roles: string): boolean;
  }
}

@Injectable()
export class EnvInfoServiceImpl extends EnvInfoService<GdfBaseCofing> {

  public get blEnvInfo(): IAppBlEnvInfo {
    // if (!this._blEnvInfo) { throw new Error('blEnvInfo was not preloaded'); } // we are not preloading till logged in
    return this._blEnvInfo;
  }
  public get uiEnvInfo(): IUiEnvInfo {
    if (!this._uiEnvInfo) { throw new Error('uiEnvInfo was not preloaded'); }
    return this._uiEnvInfo;
  }

  public get buildInfo(): IBuildInfo {
    return { short: this.buildInfoShort, full: this.buildInfoFull, html: this.buildInfoHtml };
  }

  public get envInfo(): IEnvInfo {
    return { bl: this.blEnvInfo, ui: this.uiEnvInfo, buildInfo: this.buildInfo };
  }

  public get isLoggedIn(): boolean {
    return !!this.blEnvInfo?.userInfo;
  }

  private _blEnvInfo: IAppBlEnvInfo;
  private _uiEnvInfo: IUiEnvInfo;

  config: IAppEnv;

  private get uiBuildInfo(): IUpmBuildInfo {
    return this.config.uiBuildInfo as any;
  }

  // private get blBuildInfo(): IUpmBuildInfo {
  //   const [buildNumber, committerDate, revision] = this.blEnvInfo.buildInfo.split('_');
  //   return { committerDate, buildNumber, suffix: NA, revision };
  // }

  private get buildInfoShort(): string {
    const env = this.uiBuildInfo.suffix;
    const uiBuildNumber = this.uiBuildInfo.buildNumber;
    const blBuildNumber = this.blEnvInfo?.buildInfo || NA;
    return `ENV: ${env} | UI: ${uiBuildNumber} | BL: ${blBuildNumber}`;
  }

  private get buildInfoFull(): string {
    const ui = this.uiBuildInfo.buildNumber === 'local' ? 'local' : this.toFull(this.uiBuildInfo);
    const bl = this.fullVersions().reduce((str, part, idx) => `${str}${idx % 6 ? '; ' : '\n\t'}${part}`);
    return `UI:${ui} BL:${bl}`;
  }

  private get buildInfoHtml(): string {
    const buildInfoShort = this.buildInfoShort;
    const blFull = this.fullVersions('\n');
    return `<span title="${blFull}">${buildInfoShort}</span>`;
  }

  constructor(
    private http: HttpClient,
    private uiEnvInfoService: UiEnvInfoService,
    @Optional() private store: Store<any>,
    appConfig: AppConfig,
  ) {
    super();
    this.config = appConfig.get<IAppEnv>();
  }

  public preload() {    // will be called before initializing app, by defining APP_INITIALIZER provider
    return new Promise((complete, error) => {
      this.uiEnvInfoService.loadUiEnvInfo()
        .pipe(
          switchMap((uiEnvInfo) => combineLatest([
            of(uiEnvInfo),
          ])),
          tap(([uiEnvInfo]) => {
            this._uiEnvInfo = uiEnvInfo;
            // we may not have store (e.g. login page)
            this.store && this.store.dispatch(APP_ENV_INFO_LOADED(this.envInfo));
          })
        )
        .subscribe({ complete: () => complete(null), error });
    });
  }

  public hasToken(tokens: string): boolean {
    return tokens.split('||').some((_tokens) => _tokens.split('&&').every((t) => this.blEnvInfo?.tokens?.includes(t.trim())));
  }

  public override hasRole(roles: string): boolean {
    return roles.split('||').some((_roles) => _roles.split('&&').every((t) => this.blEnvInfo?.userInfo?.roles?.includes(t.trim())));
  }

  private toFull({ buildNumber, committerDate, revision }: IUpmBuildInfo): string {
    committerDate = committerDate ? committerDate.split('T')[0].replace(/-/g, '') : null;
    return `${buildNumber || NA}_${committerDate || NA}_${revision || NA}`;
  }


  private fullVersions(): string[]
  private fullVersions(joinBy): string
  private fullVersions(joinBy?): string | string[] {
    // https://stackoverflow.com/questions/33036487/one-liner-to-flatten-nested-object
    // eslint-disable-next-line max-len
    const flatten = (obj, roots = [], sep = '.') => Object.keys(obj).reduce((memo, prop) => Object.assign({}, memo, Object.prototype.toString.call(obj[prop]) === '[object Object]' ? flatten(obj[prop], roots.concat([prop]), sep) : { [roots.concat([prop]).join(sep)]: obj[prop] }), {});

    const versions = {
      ENV: this.uiBuildInfo.suffix,
      UI: this.uiBuildInfo.buildNumber || NA,
      BL: this.blEnvInfo?.buildInfo || NA,
    };
    const arr = Object.entries(flatten(versions)).map(([key, val]) => `${key}: ${val}`);
    return joinBy ? arr.join(joinBy) : arr;
  }

  public get isUiEnvInfoPreloaded() {
    return !!this._uiEnvInfo;
  }

  private loadBlEnvInfo$: Observable<void>;
  public loadBlEnvInfo() {
    if (!this.loadBlEnvInfo$) {
      this.loadBlEnvInfo$ = this.http.get<any>(Uri.resolveSvcCtx('/environment/info')).pipe(
        tap((blEnvInfo) => {
          this._blEnvInfo = blEnvInfo;
          // we may not have store (e.g. login page)
          this.store && this.store.dispatch(APP_ENV_INFO_LOADED(this.envInfo));
        }),
        shareReplay()
      );
    }

    return this.loadBlEnvInfo$;
  }

  isBlInfoLoaded = false;


}
