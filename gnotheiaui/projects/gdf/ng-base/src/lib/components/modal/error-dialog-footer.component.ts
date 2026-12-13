// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, inject, InjectionToken, Input, ViewChild } from '@angular/core';
import { AppConfig, AppError, EnvInfoService } from '@gjax/ng-core';
import { DownloadService } from '@gjax/ng-core/services/download.service';
import { Uri } from '@gjax/uri';
import { Store } from '@ngrx/store';
import dayjs from 'dayjs';
import { LogToServerService } from '../../services/log-to-server.service';
import { ErrorDialogBodyComponent } from './error-dialog-body.component';
import { ModalFooter } from './modal.component';

export const APP_ERROR_DIALOG_ALLOW_SHOWREPORT = new InjectionToken<boolean>('app-error-dialog-allow-showReport', {
  factory: () => false,
});

export const APP_ERROR_DIALOG_ALLOW_SHOWDOWNLOAD = new InjectionToken<boolean>('app-error-dialog-allow-showdownload', {
  factory: () => false,
});

@Component({
  selector: 'lib-error-dialog-footer',
  templateUrl: './error-dialog-footer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  preserveWhitespaces: false // to correctly see data in PRE
  ,
  standalone: false
})
export class ErrorDialogFooterComponent extends ModalFooter implements AfterViewInit {

  @Input()
  public error: AppError;

  @Input()
  public override bodyComponentInstance: ErrorDialogBodyComponent;

  @ViewChild('closeBtn', { static: false }) closeBtn: ElementRef;
  @ViewChild('reloadBtn', { static: false }) reloadBtn: ElementRef;

  isLocal = false;
  incidentReportFailed: boolean;
  private allowShowReport = inject(APP_ERROR_DIALOG_ALLOW_SHOWDOWNLOAD);
  private allowShowDownload = inject(APP_ERROR_DIALOG_ALLOW_SHOWDOWNLOAD);

  constructor(private envInfoService: EnvInfoService, private download: DownloadService, config: AppConfig, private cd: ChangeDetectorRef,
    private store: Store, private logSvc: LogToServerService) {
    super();
    this.isLocal = !config.get().production || /local/.test(Uri.getHost(null));
  }

  public toggleReport() {
    this.bodyComponentInstance.toggleReport();
  }

  public async downloadReport() {

    const name = `error_report_${dayjs().format('YYYYMMDD_HHmmss')}.txt`;
    this.download.saveFile(name, await this.createContent());
  }

  private async createContent() {
    const state = await new Promise((resolve) => this.store.subscribe(resolve));
    let stateSerialized;
    try {
      stateSerialized = JSON.stringify(state);
    } catch (e) {
      stateSerialized = `State not serializable due to: ${(e as Error).message}`;
    }
    const sep = '==================== STATE: ====================';
    return `${this.error.serialize(this.envInfoService.buildInfo.full, true)}\n\n${sep}\n\n${stateSerialized}`;
  }


  public reload() {
    window.location.reload();
  }

  ngAfterViewInit(): void {
    (this.reloadBtn || this.closeBtn)?.nativeElement.focus();

    if (this.error.isWarning) {
      return;
    }
    this.logToServer();
  }

  private async logToServer() {
    this.bodyComponentInstance.markIncidentReporStarted(this.logSvc.getTraceId());
    this.logSvc.logToServer(this.error, this.store)
      .then((res) => this.bodyComponentInstance.markIncidentReported(res.traceId))
      .catch((err) => {
        this.bodyComponentInstance.markIncidentReportFailed(err);
        this.incidentReportFailed = true;
        this.cd.markForCheck();
      });

  }

  get showReport() {
    return (this.isLocal || this.allowShowReport) && !this.error?.isWarning;
  }

  get showDownload() {
    return (this.isLocal || this.incidentReportFailed || this.allowShowDownload) && !this.error?.isWarning;
  }

}
