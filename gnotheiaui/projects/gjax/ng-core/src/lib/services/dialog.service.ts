import { Inject, Injectable, InjectionToken, Optional } from '@angular/core';
import { TranslateService } from '@gjax/ng-translate';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { DialogComponent } from '../components/dialog.component';

export interface IDialogParams {
  titleCode?: string;
  title?: string;
  messageCode?: string;
  message?: string;
  isHtmlMessage?: boolean;
  confirmCode?: string;
  discardCode?: string;
  confirmPrimary?: boolean;
  titleColor?: string;
  onlyOkButton?: boolean;
  bothPrimary?: boolean;
  dialogClass?: string;
}

export const DIALOG_CONFIG = new InjectionToken<IDialogParams>('lib-dialog-config');

@Injectable()
export class DialogService {
  constructor(private service: BsModalService, private i18n: TranslateService, @Inject(DIALOG_CONFIG) @Optional() private defaultParams: IDialogParams) { }

  /**
   * Params priority:
   * titleCode over title
   * messageCode over message
   */

  private showDialog(params: IDialogParams): Observable<boolean> {
    params = { ...(this.defaultParams || {}), ...params };

    const title = params.titleCode ? this.i18n.translate(params.titleCode) : params.title;
    const message = params.messageCode ? this.i18n.translate(params.messageCode) : params.message;
    const { isHtmlMessage, confirmPrimary, confirmCode, discardCode, titleColor, onlyOkButton, bothPrimary, dialogClass } = params;

    const initialState = { title, message, isHtmlMessage, confirmPrimary, confirmCode, discardCode, titleColor, onlyOkButton, bothPrimary };
    Object.entries(initialState).forEach(([k, v]) => v == null && (delete initialState[k]));

    this.service.show(DialogComponent, { initialState, ignoreBackdropClick: true, class: dialogClass });

    return this.service.onHide.pipe(
      map((decision) => decision === DialogComponent.CONFIRM),
      take(1)
    );
  }

  public question(params: IDialogParams): Observable<boolean> {
    params = { ...params };
    if (!params.titleCode && !params.title) { params.title = this.i18n.translate('question'); }
    if (!params.dialogClass) { params.dialogClass = 'question'; }
    return this.showDialog(params);
  }

  public warning(params: IDialogParams): Observable<boolean> {
    params = { ...params };
    if (!params.titleCode && !params.title) { params.title = this.i18n.translate('warning'); }
    if (!params.titleColor) { params.titleColor = 'warning'; }
    if (!params.dialogClass) { params.dialogClass = 'warning'; }
    params.onlyOkButton = true;

    return this.showDialog(params);
  }

  public error(params: IDialogParams): Observable<boolean> {
    params = { ...params };
    if (!params.titleCode && !params.title) { params.title = this.i18n.translate('error'); }
    if (!params.titleColor) { params.titleColor = 'danger'; }
    if (!params.dialogClass) { params.dialogClass = 'error'; }
    params.onlyOkButton = true;

    return this.showDialog(params);
  }
}
