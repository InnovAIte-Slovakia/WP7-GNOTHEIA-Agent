import { Injectable } from '@angular/core';
import { ErrorServiceImpl } from '@gdf/ng-base/services/error.service-impl';
import { ModalService } from '@gdf/ng-base/services/modal.service';


ModalService.MESSAGE_MODAL_SIZE.width = 800;
ModalService.ERROR_MODAL_SIZE.width = 800; // override base size
ModalService.ERROR_MODAL_SIZE_WARNING.width = 800;

@Injectable()
export class AppErrorServiceImpl extends ErrorServiceImpl {

  protected override getSize(isWarning) {
    return isWarning ? ModalService.ERROR_MODAL_SIZE_WARNING : ModalService.ERROR_MODAL_SIZE;
  }

  //UI wants only red errors, because of mbs
  // protected override getClass(isWarning: any): string {
  //   return isWarning ? 'alert alert-warning' : 'alert alert-error';
  // }

}
