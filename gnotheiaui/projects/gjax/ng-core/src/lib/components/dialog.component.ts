import { Component, ChangeDetectionStrategy } from '@angular/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';

@Component({
  templateUrl: './dialog.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class DialogComponent {
  public static CONFIRM = 'CONFIRM';
  public static DISMISS = 'DISMISS';

  public title: string;
  public message: string;
  public isHtmlMessage: boolean;

  public confirmCode = 'yes';
  public discardCode = 'no';
  public confirmPrimary = true;
  public titleColor = 'primary';
  public onlyOkButton = false;
  public bothPrimary = false;

  constructor(private bsModalRef: BsModalRef, private modalService: BsModalService) {
  }

  public get headerClass() {
    return `modal-header text-${this.titleColor}`;
  }

  public close(confirm) {
    this.modalService.setDismissReason(confirm ? DialogComponent.CONFIRM : DialogComponent.DISMISS);
    this.bsModalRef.hide();
  }

}
