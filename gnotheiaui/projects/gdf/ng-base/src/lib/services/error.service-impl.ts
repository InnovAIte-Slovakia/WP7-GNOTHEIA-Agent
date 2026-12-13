import { Injectable } from '@angular/core';
import { AppError, EnvInfoService } from '@gjax/ng-core';
import { of } from 'rxjs';
import { ErrorDialogBodyComponent } from '../components/modal/error-dialog-body.component';
import { ErrorDialogFooterComponent } from '../components/modal/error-dialog-footer.component';
import { ErrorService } from '../services/error.service';
import { ModalService } from '../services/modal.service';

// AR: toto by nemuselo byt cez abstraktnu + impl, ale pred tym som to mal v roznych projektoch

@Injectable()
export class ErrorServiceImpl extends ErrorService {

  public constructor(private modalService: ModalService, private envInfoService: EnvInfoService) {
    super();
  }

  protected getSize(isWarning): { height: number, width: number } {
    return isWarning ? ModalService.ERROR_MODAL_SIZE_WARNING : ModalService.ERROR_MODAL_SIZE;
  }

  protected getClass(isWarning): string {
    return 'alert alert-error'; // in most projects we have just err
  }

  protected showDialog(error: AppError) {
    if (error.wasShown) { return { closeValue$: of(null) }; }
    error.wasShown = true;

    error.logToConsole(this.envInfoService.buildInfo.full, 'ErrorService::showDialog');

    return this.modalService.show(ErrorDialogBodyComponent, {
      backdrop: 'static',
      keyboard: this.isClosable(error),
      componentParams: { error },
      footerComponent: ErrorDialogFooterComponent,
      footerComponentParams: { error },
      titleCode: error.isWarning ? 'warning' : 'error',
      minimizable: false,
      maximizable: false,
      resizable: false,
      center: true,
      class: this.getClass(error.isWarning),
      ...this.getSize(error.isWarning)
    });
  }


}
