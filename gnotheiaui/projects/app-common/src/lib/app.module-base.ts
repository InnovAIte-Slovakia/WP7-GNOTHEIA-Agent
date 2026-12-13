/**
 * MODULE TO BE USED BY BOTH UI APP
 * shared code, that would be in app-ui' app.module, if we have only one UI app
 *
 * Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
 */

// bussiness api modules
import { AgGridModule } from 'ag-grid-angular';
import { provideGlobalGridOptions } from 'ag-grid-community';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { ErrorHandler, ModuleWithProviders, NgModule, provideAppInitializer } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouteReuseStrategy } from '@angular/router';
import { enumConfig, enumConfigServerSearch } from '@app/common/enum.config';
import { GdfBaseCofing } from '@gdf/ng-base/app-config';
import { APP_ERROR_DIALOG_ALLOW_SHOWDOWNLOAD, APP_ERROR_DIALOG_ALLOW_SHOWREPORT } from '@gdf/ng-base/components/modal/error-dialog-footer.component';
import { REDUX_PAGE_CONFING, ReduxPageConfig } from '@gdf/ng-base/components/redux-page-base';
import { ITextConfig, TEXT_CONFIG } from '@gdf/ng-base/components/text.component';
import { NG_ENUM_CONFIG_SERVER_SEARCH } from '@gdf/ng-base/directives/enum-server-search.directive';
import { LanguageHeaderInterceptor } from '@gdf/ng-base/http/interceptors/language-headers.interceptor';
import { NgBaseModule } from '@gdf/ng-base/ng-base.module';
import { KeepLastPagesRouteReuseService } from '@gdf/ng-base/routing/keep-last-pages-route-reuse-strategy';
import { CHECK_VERSION_CONFIG, CheckVersionConfig } from '@gdf/ng-base/services/check-version.service';
import { NG_ENUM_CONFIG } from '@gdf/ng-base/services/enum.service';
import { ErrorService } from '@gdf/ng-base/services/error.service';
import { LogToServerService } from '@gdf/ng-base/services/log-to-server.service';
import { PAGE_STORE_CONFING, PageStoreConfig } from '@gdf/ng-base/store/page.store';
import {
  APP_CONFIG_DATA,
  AppConfig,
  ContentTypeInterceptor,
  ERR_ADDITIONAL_APP_INFO_FN,
  EnumService, EnvInfoService,
  FIELD_CONFIG, GJAX_AJV_REMOVE_ADDITIONAL, GuiBlockingInterceptor,
  HTTP_ERR_HEADERS_TO_OBJ_FN,
  Handle201Interceptor,
  IAppConfig, IFieldConfig, JsonInterceptor,
  JsonSchemaValidationInterceptor,
  NgCoreModule, WrapErrorInterceptor,
  XHeadersInterceptor
} from '@gjax/ng-core';
import { NG_TRANSLATE_DICTIONARY, NgTranslateModule, TranslateService } from '@gjax/ng-translate';
import { NgSelectConfig } from '@ng-select/ng-select';
import { INITIAL_STATE, StoreModule } from '@ngrx/store';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { BsDatepickerConfig, BsDatepickerModule, BsDaterangepickerConfig } from 'ngx-bootstrap/datepicker';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { ModalModule } from 'ngx-bootstrap/modal';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { ToastrModule } from '@openng/ngx-toastr';
import { appCommonEnvironment } from '../environments/environment';
import { IAppEnv } from '../environments/environment.common';
import { AppCommonModule } from './app-common.module';
import { APP_RELOADING } from './app.component-base';
import { Handle401Interceptor } from './http/handle-401.interceptor';
import { headersToObj } from './http/http-err-headers-to-obj';
import { dictionaries } from './i18n';
import { MainLayoutModule } from './layout/main-layout';
import { PublicLayoutModule } from './layout/public-layout';
import { AppErrorServiceImpl } from './services/app-error.service-impl';
import { EnumServiceImpl } from './services/enum.service';
import { EnvInfoServiceImpl } from './services/env-info.service';
import { GlobalErrorHandlerImpl } from './services/global-error-handler';
import { LogToServerServiceImpl } from './services/log-to-server.service';
import { appCommonReducer } from './store';
import { TracingModule } from './tracing.module';
import { langAppInitializerFactory } from './util/lang-app-initializer';

@NgModule({
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    // Tracing is opt-in per environment; see `tracing.enabled` in environments/environment*.ts.
    ...(appCommonEnvironment.tracing.enabled ? [TracingModule] : []),
    NgTranslateModule.forRoot(),
    NgCoreModule.forRoot(),
    NgBaseModule.forRoot(),
    AppCommonModule.forRoot(),
    StoreModule.forRoot({ appCommon: appCommonReducer }),
    MainLayoutModule,
    PublicLayoutModule,
    AgGridModule,
    // ===== page modules =====
    // ===== other =====
    BsDatepickerModule,
    BsDropdownModule,
    ModalModule,
    TooltipModule,
    ToastrModule.forRoot({
      positionClass: 'toast-bottom-right',
      easeTime: 0 /*, disableTimeOut: true*/
    }),
    CollapseModule,
    DragDropModule
  ],
  exports: [
    // epport those that are used in app.component in main apps
    ...(appCommonEnvironment.tracing.enabled ? [TracingModule] : []),
    NgCoreModule,
    AppCommonModule
  ],
})
export class AppModuleBase {
  constructor() {
    // ag-grid 36 defaults to the Theming API while this app ships the v32
    // CSS-file themes (`ag-grid.css` + `ag-theme-balham`, bundled by
    // _ag-grid.scss). Opt every grid into the legacy CSS theme; otherwise
    // ag-grid raises error #239 and renders unstyled/blank grid cells.
    // Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
    provideGlobalGridOptions({ theme: 'legacy' });
  }

  static forRoot(environment: IAppConfig): ModuleWithProviders<AppModuleBase> {
    return {
      ngModule: AppModuleBase,
      providers: [
        {
          provide: APP_CONFIG_DATA,
          useValue: environment
        },
        provideAppInitializer(langAppInitializerFactory),
        {
          provide: NgSelectConfig,
          deps: [TranslateService],
          useFactory: (i18n: TranslateService) => (<NgSelectConfig>{
            notFoundText: i18n.translate('msgNoItemsFound')
          })
        },
        {
          provide: APP_RELOADING,
          useFactory: () => ({ reloading: false })
        },
        {
          provide: NG_TRANSLATE_DICTIONARY,
          useValue: { dictionaries, override: true },
          multi: true
        },
        EnvInfoServiceImpl,
        {
          provide: EnvInfoService,
          useExisting: EnvInfoServiceImpl
        },
        {
          provide: EnumService,
          useClass: EnumServiceImpl
        },
        {
          provide: ErrorHandler,
          useClass: GlobalErrorHandlerImpl
        },
        {
          provide: ErrorService,
          useClass: AppErrorServiceImpl
        },
        {
          provide: LogToServerService,
          useClass: LogToServerServiceImpl
        },
        {
          provide: INITIAL_STATE,
          useFactory: (appConfig: AppConfig) => {
            const config = appConfig.get<GdfBaseCofing>();
            const CURRENT_LANG = localStorage && localStorage.getItem('locale');
            // const sessionTimeoutSeconds = config.sessionTimeoutMinutes * 60;
            const state = {
              envInfo: {
                buildInfo: { full: '<PENDING>', html: '', short: '' }
              },
              supportedLanguages: config.supportedLangs,
              // tslint:disable-next-line:no-bitwise
              currentLang: ~config.supportedLangs.indexOf(CURRENT_LANG) ? CURRENT_LANG : config.defaultLang,
              // remainingSessionSeconds: sessionTimeoutSeconds, // NOT USED
              navbarExpanded: false,
              guiBlocking: { blocking: [], loading: [] },
              breadcrumbs: [],
              mainMenu: { expandedFields: [] }
            };
            return { appCommon: state };
          },
          deps: [AppConfig]
        },
        {
          provide: NG_ENUM_CONFIG,
          useValue: enumConfig
        },
        {
          provide: NG_ENUM_CONFIG_SERVER_SEARCH,
          useValue: enumConfigServerSearch
        },
        {
          provide: HTTP_ERR_HEADERS_TO_OBJ_FN,
          useValue: headersToObj
        },
        { provide: APP_ERROR_DIALOG_ALLOW_SHOWREPORT, useValue: true },
        { provide: APP_ERROR_DIALOG_ALLOW_SHOWDOWNLOAD, useValue: true },
        // JsonSchemaValidationInterceptor lazily imports ajv on the first schema compile.
        // Do not provide GJAX_AJV_CONSTRUCTOR here: a static `import * as Ajv from 'ajv'`
        // yields the module namespace object under the production esbuild build (not the
        // constructor), which crashed the first validated request with "n is not a constructor".
        { provide: GJAX_AJV_REMOVE_ADDITIONAL, useValue: 'failing' },
        // ==== HTTP CHAIN ====
        // BEFOR REQUEST ONLY
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
        { provide: HTTP_INTERCEPTORS, useClass: JsonSchemaValidationInterceptor, multi: true }, // will be last on resp
        { provide: HTTP_INTERCEPTORS, useClass: XHeadersInterceptor, multi: true },
        { provide: HTTP_INTERCEPTORS, useClass: LanguageHeaderInterceptor, multi: true },
        // { provide: HTTP_INTERCEPTORS, useClass: ReplaceCtxInterceptor, multi: true },
        // { provide: HTTP_INTERCEPTORS, useClass: ResolveCtxInterceptor, multi: true },
        // BEFORE & AFTER (after are executed in reverse order)
        // WrapErrorInterceptor will be last, so errors from other interceptors are wrapped
        { provide: HTTP_INTERCEPTORS, useClass: GuiBlockingInterceptor, multi: true },
        // { provide: HTTP_INTERCEPTORS, useClass: HeartbeatInterceptor, multi: true },
        // { provide: HTTP_INTERCEPTORS, useClass: RetryCcidInterceptor, multi: true },
        // { provide: HTTP_INTERCEPTORS, useClass: RetryInterceptor, multi: true },
        { provide: HTTP_INTERCEPTORS, useClass: WrapErrorInterceptor, multi: true },
        { provide: HTTP_INTERCEPTORS, useClass: Handle201Interceptor, multi: true },
        { provide: HTTP_INTERCEPTORS, useClass: Handle401Interceptor, multi: true },
        { provide: HTTP_INTERCEPTORS, useClass: ContentTypeInterceptor, multi: true },
        { provide: HTTP_INTERCEPTORS, useClass: JsonInterceptor, multi: true }, // last, so body is parsed as first
        {
          provide: FIELD_CONFIG,
          useValue: { errorOnDirty: true, labelAsTitle: true, defaultMaxLength: 512, defaultTextareaMaxLength: 20000 } as IFieldConfig
        },
        {
          provide: TEXT_CONFIG,
          useValue: { labelAsTitle: true } as ITextConfig
        },
        {
          provide: RouteReuseStrategy,
          useFactory: () => new KeepLastPagesRouteReuseService(1, { DETAIL: 3 }) // in standard scenario - 1 for search 3 for detail
        },
        {
          provide: BsDatepickerConfig,
          useFactory: () => (<BsDatepickerConfig>{
            ...new BsDatepickerConfig(),
            selectFromOtherMonth: true,
            returnFocusToInput: true,
            customTodayClass: 'bs-date-picker-today',
            showTodayButton: false,
            showWeekNumbers: false,
            adaptivePosition: true // nesprava sa to dobre ak mam input v gride, na uplne zlom mieste sa vyrendruje
          })
        },
        {
          provide: BsDaterangepickerConfig,
          useFactory: () => (<BsDaterangepickerConfig>{
            ...new BsDaterangepickerConfig(),
            selectFromOtherMonth: true,
            returnFocusToInput: true,
            customTodayClass: 'bs-date-picker-today',
            showTodayButton: false,
            showWeekNumbers: false,
            adaptivePosition: true // nesprava sa to dobre ak mam input v gride, na uplne zlom mieste sa vyrendruje
          })
        },
        {
          provide: ERR_ADDITIONAL_APP_INFO_FN,
          useFactory: (envInfo: EnvInfoService) => () => [
            `USER: ${envInfo.envInfo?.bl?.userInfo?.login}`,
            `USER_ROLES: ${envInfo.envInfo?.bl?.userInfo?.roles?.join(', ')}`
          ],
          deps: [EnvInfoService]
        },
        {
          provide: CHECK_VERSION_CONFIG,
          useFactory: (config: AppConfig) => {
            const conf = config.get<IAppEnv>();
            return <CheckVersionConfig>{
              buildNumber: conf.uiBuildInfo.buildNumber,
              timeout: conf.isLocal ? 15 * 60 * 1000 : 5 * 60 * 1000,
              url: 'assets/buildInfo.json',
              errorAsToast: true
            };
          },
          deps: [AppConfig]
        },
        {
          provide: REDUX_PAGE_CONFING,
          useFactory: (config: AppConfig) => (<ReduxPageConfig>{
            isLocal: config.get<IAppEnv>().isLocal,
            checkDirtyBeforeUnload: true
          }),
          deps: [AppConfig]
        },
        {
          provide: PAGE_STORE_CONFING,
          useValue: <PageStoreConfig>{ defaultPageSize: 25 },
        }
      ]
    };
  }
}
