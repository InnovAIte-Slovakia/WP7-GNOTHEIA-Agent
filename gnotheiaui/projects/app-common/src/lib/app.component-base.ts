import {
  Directive, HostListener, Inject, InjectionToken, NgZone, OnDestroy, OnInit, ViewChild
} from '@angular/core';
import { RouteConfigLoadEnd, RouteConfigLoadStart, Router, RouterOutlet } from '@angular/router';
import { CheckVersionService } from '@gdf/ng-base/services/check-version.service';
import { DumpService } from '@gdf/ng-base/services/dump.service';
import { AppConfig, ExtraModuleInjector, GuiBlockingService, HeartbeatService } from '@gjax/ng-core';
import { FORMATTERS, TranslateService } from '@gjax/ng-translate';
import { NgSelectConfig } from '@ng-select/ng-select';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import minMax from 'dayjs/plugin/minMax';
import quarterOfYear from 'dayjs/plugin/quarterOfYear';
import relativeTime from 'dayjs/plugin/relativeTime';
import weekDay from 'dayjs/plugin/weekday';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { distinctUntilChanged, filter, skip } from 'rxjs/operators';
import { IAppEnv } from '../environments/environment.common';
import { APP_BLOCK_GUI, APP_UNBLOCK_GUI } from './store/app-common.actions';
import { AppCommonState } from './store/app-common.reducer';
import './util/dayjs-plugins'; // initialize dayjs plugins
import './util/formatters'; // inject app formatters to FormatterService & ng-translate formatters

const EVENTS = ['click', 'keydown', 'keyup', 'keypress']; // heartbeat events

dayjs.extend(weekDay); // use plugin globally // TODO: load from config file on demand?
dayjs.extend(quarterOfYear); // use plugin globally // TODO: load from config file on demand?
dayjs.extend(isSameOrAfter); // use plugin globally // TODO: load from config file on demand?
dayjs.extend(isSameOrBefore); // use plugin globally // TODO: load from config file on demand?
dayjs.extend(minMax); // use plugin globally // TODO: load from config file on demand?
dayjs.extend(relativeTime); // use plugin globally // TODO: load from config file on demand?
dayjs.extend(duration); // use plugin globally // TODO: load from config file on demand?

export interface IAppReloading {
  reloading: boolean;
}
export const APP_RELOADING = new InjectionToken<IAppReloading>('app-reloading');

@UntilDestroy()
@Directive()
export abstract class AppComponentBase implements OnInit, OnDestroy {

  public readonly guiBlocking$ = this.store.select(({ appCommon: { guiBlocking } }) => guiBlocking);
  private readonly currentLang$ = this.store.select(({ appCommon: { currentLang } }) => currentLang);

  private config: IAppEnv;

  @ViewChild(RouterOutlet, { static: false }) private routerOutlet: RouterOutlet;

  constructor(
    private store: Store<{ appCommon: AppCommonState }>,
    private i18n: TranslateService,
    private bsLocalceService: BsLocaleService,
    guiBlocking: GuiBlockingService,
    private router: Router,
    private dump: DumpService,
    checkVersion: CheckVersionService,
    appConfig: AppConfig,
    _emi: ExtraModuleInjector,
    private ngZone: NgZone,
    private hb: HeartbeatService,
    @Inject(APP_RELOADING) protected appReloading: IAppReloading,
    protected zone: NgZone,
    ngSelectConfig: NgSelectConfig,

  ) {
    // override number and currency formatter locales to match libNumberControl
    // TODO: better way?
    Object.assign(FORMATTERS, {
      number: (value: number, dictionary, locale, maxPlaces?, minPlaces?: number, style?: any) =>
        (value || 0).toLocaleString('sk', {
          style,
          minimumFractionDigits: minPlaces != null ? minPlaces : (maxPlaces || 0),
          maximumFractionDigits: maxPlaces == null ? 15 : maxPlaces // AR big number (15) to override locale default, if wee need specify small-do it explicitely
        }),
      currency: (value, dictionary, locale) => {
        if (value.value == null) { return ''; }
        return `${value.value.toLocaleString('sk')} ${dictionary[value.currency] || value.currency}`;
      },
    });
    this.config = appConfig.get<IAppEnv>();

    ngSelectConfig.bindLabel = 'name'; // override default
    ngSelectConfig.appendTo = 'body';

    this.router.events.pipe(
      filter((event) => event instanceof RouteConfigLoadStart),
      untilDestroyed(this)
    ).subscribe(({ route: { path } }: RouteConfigLoadStart) => {
      const op = { id: path, method: path, url: path };
      guiBlocking.block(op);
      setTimeout(() => guiBlocking.unblock(op), 5 * 1000); // AR: error tu nemam kde odchytit, tak ak sa neunblockne do 5s, tak unblocknem automaticky
    });

    this.router.events.pipe(
      filter((event) => event instanceof RouteConfigLoadEnd),
      untilDestroyed(this)
    ).subscribe(({ route: { path } }: RouteConfigLoadEnd) => guiBlocking.unblock({ id: path, method: path, url: path }));

    guiBlocking.onBlock
      .pipe(untilDestroyed(this))
      .subscribe(({ id, method, url }) => store.dispatch(APP_BLOCK_GUI(id, method, url)));
    guiBlocking.onUnblock
      .pipe(untilDestroyed(this))
      .subscribe(({ id }) => store.dispatch(APP_UNBLOCK_GUI(id)));

    checkVersion.startChecking();
  }

  public ngOnInit() {
    this.currentLang$
      .pipe(
        distinctUntilChanged(),
        skip(1),
        untilDestroyed(this)
      )
      .subscribe((lang) => this.onLangChange(lang));
    // this.i18n.langChanged
    //   .pipe(untilDestroyed(this))
    //   .subscribe(() => this.rerender());

    this.ngZone.runOutsideAngular(() => EVENTS.forEach((evt) => document.body.addEventListener(evt, () => this.hb.announceActivity())));
  }

  public ngOnDestroy(): void {
    this.ngZone.runOutsideAngular(() => EVENTS.forEach((evt) => document.body.removeEventListener(evt, () => this.hb.announceActivity())));
  }

  private onLangChange(lang: string) { // AR: v tomto projekte by sa nikdy nemalo zavolat
    localStorage.setItem('locale', lang);
    // AR: nemame pure pipe, hack s reloading nie je v poriadku, screen sa aj tak nanovo creatate
    // tak ci tak treba ciselniky nanovo loadnut, data maju resolved hodnoty, a pod..
    this.zone.run(() => window.location.reload()); // inak pada captcha

    this.bsLocalceService.use(lang);
    this.i18n.lang = lang;
  }

  // private rerender() {
  //   setTimeout(() => { // set timeout, beacuse otherwise same handler in policyPage would not be called
  //     // this.appReloading.reloading = true;
  //     // // force rerender of whole app (so our pure translate pipes will rerender)
  //     // // tslint:disable-next-line:max-line-length
  //     // // https://stackoverflow.com/questions/41869301/how-to-re-trigger-all-pure-pipes-on-all-component-tree-in-angular-2
  //     // this.cd.detectChanges();
  //     // this.appReloading.reloading = false;
  //     // this.cd.detectChanges();
  //     // this.cd.markForCheck();
  //   }, 0);
  // }

  @HostListener('document:keydown.control.shift.s')
  dumpState() {
    if (!this.config.isLocal /*&& !this.config.isGtiTest*/) { return; }

    this.dump.downloadDump(this.routerOutlet);
  }

}
