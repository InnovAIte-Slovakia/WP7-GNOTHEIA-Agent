import { Injectable } from '@angular/core';
import { DialogService, IDialogParams } from '@gjax/ng-core';
import { Observable } from 'rxjs';
import { ModalService } from './modal.service';


@Injectable()
export class DialogServiceAdapter extends DialogService { // to be injected aj DialogService provider, o older gjax components use it as well
  constructor(private modal: ModalService) {
    super(null, null, null);
  }

  override error(params: IDialogParams): Observable<boolean> {
    throw new Error('not implemented');
  }

  override  question({ message, messageCode, isHtmlMessage, titleCode, title, confirmCode, discardCode, onlyOkButton }: IDialogParams): Observable<boolean> {
    return this.modal.question(message || messageCode, !!messageCode, isHtmlMessage, title || titleCode, null, { confirmCode, discardCode, onlyOkButton });
  }

  override  warning(params: IDialogParams): Observable<boolean> {
    throw new Error('not implemented');
  }
}
