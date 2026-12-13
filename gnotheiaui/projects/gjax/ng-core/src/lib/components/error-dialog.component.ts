// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Inject, InjectionToken, Input, Optional, Output, ViewChild } from '@angular/core';
import { TranslateService } from '@gjax/ng-translate';
import dayjs from 'dayjs';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { AppError } from '../error';
import { EnvInfoService } from '../services';
import { DownloadService } from '../services/download.service';

export interface IAppState {
  getState: () => any;
}

export const APP_STATE = new InjectionToken<IAppState>('app-state-provider');

@Component({
  selector: 'error-dialog',
  styleUrls: ['./error-dialog.component.scss'],
  templateUrl: './error-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  preserveWhitespaces: false // to correctly see data in PRE
  ,
  standalone: false
})
export class ErrorDialogComponent implements AfterViewInit {

  @Output()
  public dismissed = new EventEmitter();

  @Input()
  public set error(error: AppError) {
    this._error = error;
    this._reportVisible = false;
    if (!this._initialized) { return; }
    this.toggle(!!error);
  }
  public get error(): AppError { return this._error; }

  public get closable(): boolean {
    return true; // || this.error && !this.error.isFatal; // we have it turned on always
  }

  public get dialogConfig(): { backdrop: 'static', keyboard: boolean } {
    return { backdrop: 'static', keyboard: this.closable };
  }

  public get reportVisible(): boolean {
    return this.error && this._reportVisible;
  }

  public get serializedError() {
    return this._error.serialize(this.envInfoService.buildInfo.full);
  }

  @ViewChild('staticModal', { static: true })
  private staticModal: ModalDirective;

  private _error: AppError;
  private _reportVisible = false;
  private _initialized = false;

  constructor(
    private cd: ChangeDetectorRef,
    private envInfoService: EnvInfoService,
    private i18n: TranslateService,
    private download: DownloadService,
    @Optional() @Inject(APP_STATE) private store?: IAppState) {
  }

  public ngAfterViewInit() {
    this._initialized = true;
    this.toggle(!!this.error);
  }

  public get title() {
    return this.i18n.translate(this.error && this.error.isWarning ? 'warning' : 'error');
  }

  public toggleReport() {
    this._reportVisible = !this._reportVisible;
    this.cd.markForCheck();
  }

  public downloadReport() {
    const state = this.store && this.store.getState();
    let stateSerialized;
    try {
      stateSerialized = JSON.stringify(state, null, '\t');
    } catch (e) {
      stateSerialized = `State not serializable due to: ${e instanceof Error ? e.message : e}`;
    }
    const name = `error_report_${dayjs().format('YYYYMMDD_HHmmss')}.txt`;
    const sep = '==================== STATE: ====================';
    const content = `${this.serializedError}\n\n${sep}\n\n${stateSerialized}`;
    this.download.saveFile(name, content);
  }

  public reload() {
    window.location.reload();
  }

  public getMessage(appError: AppError) {
    return appError.isMessageCode ? this.i18n.translate(appError.message, ...appError.messageCodeParams) : appError.message;
  }

  private toggle(show) {
    if (show) {
      this._error.logToConsole(this.envInfoService.buildInfo.full, 'ErrorDialogComponent::show');
      this.staticModal.show();
    } else {
      this.staticModal.hide();
    }
  }

}
