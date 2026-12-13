// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input } from '@angular/core';
import { AppError, EnvInfoService } from '@gjax/ng-core';
import { TranslateService } from '@gjax/ng-translate';
import { ModalService } from '../../services/modal.service';
import { ModalBody } from './modal.component';

@Component({
  selector: 'lib-error-dialog-body',
  styleUrls: ['./error-dialog-body.component.scss'],
  templateUrl: './error-dialog-body.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  preserveWhitespaces: false // to correctly see data in PRE
  ,
  standalone: false
})
export class ErrorDialogBodyComponent extends ModalBody {
  @Input()
  public error: AppError;

  @Input()
  public incidentReported: string;
  @Input()
  public incidentReportFail = false;
  @Input()
  public incidentReportStartedForPage: string;

  public reportVisible = false;

  public get serializedError() {
    if (!this._serialized) {
      this._serialized = this.error.serialize(this.envInfoService.buildInfo.full);
    }
    return this._serialized;
  }

  private _serialized: string;

  constructor(private cd: ChangeDetectorRef, private envInfoService: EnvInfoService, private i18n: TranslateService) {
    super();
  }

  public toggleReport() {
    this.reportVisible = !this.reportVisible;
    this.cd.markForCheck();

    this.modalComponent.resize(null, this.reportVisible ? window.innerHeight - 50 : ModalService.ERROR_MODAL_SIZE.height);
    this.modalComponent.recenter();
  }

  public getMessage(appError: AppError) {
    return appError.isMessageCode ? this.i18n.translate(appError.message, ...appError.messageCodeParams) : appError.message;
  }

  public markIncidentReporStarted(pageTraceId) {
    this.incidentReportStartedForPage = pageTraceId;
    this.cd.markForCheck();
  }

  public markIncidentReported(traceId) {
    this.incidentReported = traceId;
    this.cd.markForCheck();
  }

  public markIncidentReportFailed(err) {
    this.incidentReportFail = true;
    this.cd.markForCheck();
    console.error('Error while incident report', err);
  }

}
