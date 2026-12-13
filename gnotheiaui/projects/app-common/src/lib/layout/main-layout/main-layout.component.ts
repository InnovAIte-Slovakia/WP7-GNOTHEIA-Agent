// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { APP_RELOADING, IAppReloading } from '@app/common/app.component-base';
import { AppDialogService } from '@app/common/services/app-dialog.service';
import { AuthService } from '@app/common/services/auth.service';
import { UserInfoService } from '@app/common/services/user-info.service';
import { WndService } from '@gdf/ng-base/services/wnd.service';
import { AppConfig, EnvInfoService, ExtraModuleInjector } from '@gjax/ng-core';
import { TranslateService } from '@gjax/ng-translate';
import { Uri } from '@gjax/uri';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { ToastrService } from '@openng/ngx-toastr';
import { IAppEnv } from 'projects/app-common/src/environments/environment.common';
import { Observable } from 'rxjs';
import { APP_CHANGE_LANGUAGE, APP_UPDATE_LOCATION } from '../../store/app-common.actions';
import { AppCommonState, AppState } from '../../store/app-common.reducer';
import { menuDataFn } from './menu-data';
import { MenuDataItem, MenuItemClickCode } from './menu-interfaces';


@UntilDestroy()
@Component({
  selector: 'app-main',
  styleUrls: ['./main-layout.component.scss'],
  templateUrl: './main-layout.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class MainLayoutComponent implements OnInit {

  public state: AppCommonState;
  private appDialog = inject(AppDialogService);
  private readonly state$ = this.store.select((appCommonState) => appCommonState);

  config: IAppEnv;

  public appReloading: IAppReloading;

  private userInfo = inject(UserInfoService);
  private authService = inject(AuthService);
  public username: string = this.userInfo.name;

  taskOverview$: Observable<number>;

  envStyle = {};

  public menuData: MenuDataItem[];
  private envInfo = inject(EnvInfoService);

  public lang = this.i18n.lang;
  public dateNow = this.i18n.format(new Date(), 'date');


  constructor(
    private cd: ChangeDetectorRef,
    private appConfig: AppConfig,
    private store: Store<AppState>,
    private router: Router,
    private http: HttpClient,
    protected toastr: ToastrService,
    private i18n: TranslateService,
    private wnd: WndService
  ) {
    // so we do not have to send it in constructor
    this.appReloading = ExtraModuleInjector.get<IAppReloading>(APP_RELOADING);

    this.menuData = menuDataFn(i18n);

    this.router.events.subscribe((data) => {
      if (data instanceof NavigationEnd) {
        this.store.dispatch(APP_UPDATE_LOCATION(data.url));
      }
    });


    this.config = appConfig.get<IAppEnv>();

    // this.heartbeatService.remainingSessionSeconds$
    //   .pipe(untilDestroyed(this))
    //   .subscribe((seconds) => store.dispatch(APP_HEARTHBEAT_TICK(seconds)));

    // AR: set it here, from env info, we have it configured from outside (not our config)
    // this.heartbeatService.setSessionTimeoutMinutes(this.envInfo.uiEnvInfo.sessionTimeoutMinutes);

    this.checkCriticalHeartbeat();
  }

  private checkCriticalHeartbeat() {
    // if (this.hbSub) {
    //   this.hbSub.unsubscribe();
    // }
    // this.hbSub = this.heartbeatService.remainingSessionSeconds$
    //   .pipe(
    //     filter((seconds) => (seconds / 60) <= this.envInfo.uiEnvInfo.sessionTimeoutMinutesCritical),
    //     take(1),
    //     switchMap(() => this.modal.message('heartbeatTimeoutDialogMessage', true, true)),
    //     tap(() => this.checkCriticalHeartbeat()),
    //     untilDestroyed(this)
    //   )
    //   .subscribe();
  }


  public ngOnInit() {
    this.state$.pipe(untilDestroyed(this)).subscribe((state) => this.onStateChange(state));
  }

  public onStateChange({ appCommon }: AppState) {
    this.state = appCommon;
    this.cd.markForCheck();
  }

  public changeLanguage(lang: string) {
    this.store.dispatch(APP_CHANGE_LANGUAGE(lang, this.appConfig.get()));
  }

  public menuItemClick(code: MenuItemClickCode) {
    switch (code) {
      case 'RELEASE_CACHE': {
        this.http.post(Uri.resolveSvcCtx('/cache/release'), null)
          .subscribe({
            next: () => this.toastr.success(this.i18n.translate('releaseCacheSuccessful')),
            error: () => this.toastr.error(this.i18n.translate('releaseCacheError'))
          });
        break;
      }
    }
  }

  public logout() {
    this.authService.logout();
  }

}
