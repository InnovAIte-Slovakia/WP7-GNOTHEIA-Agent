// Modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/deepseek-v4.1-flash
// zoneless: the NgZone.run(() => null) "force draw" hack became a no-op under NoopNgZone. ngx-bootstrap
// 21.2 ComponentLoader marks and detects the modal content before emitting onShown, and
// ModalComponent.loadComponent() marks the dynamically created body/footer - change detection is
// already scheduled, so the hack (and the NgZone dependency) is removed.
import { ComponentRef, Injectable, Injector, StaticProvider, Type } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { omitBy, pick } from 'lodash-es';
import { ComponentLoaderFactory } from 'ngx-bootstrap/component-loader';
import { BsModalRef, BsModalService, ModalBackdropComponent, ModalOptions } from 'ngx-bootstrap/modal';
import { Observable, Subject } from 'rxjs';
import { take } from 'rxjs/operators';
import { DialogWithCancelFooterComponent } from '../components/modal/dialog-with-cancel-footer.component';
import { MessageDialogBodyComponent } from '../components/modal/message-dialog-body.component';
import { MessageDialogFooterComponent } from '../components/modal/message-dialog-footer.component';
import { ModalBody, ModalComponent } from '../components/modal/modal.component';
import { ModalManagerService } from './modal-manager.service';

export interface IModalOptions extends Omit<ModalOptions, 'initialState'> {
  nonModal?: boolean;
  width?: number;
  height?: number;
  title?: string;
  titleCode?: string;
  resizable?: boolean;
  minimizable?: boolean;
  maximizable?: boolean;
  closable?: boolean;
  center?: boolean;
  dragPosition?: { x: number; y: number; };
  movedByUser?: boolean;
  reusedCloseValue$?: Subject<any>; // when replacing one dialog for another

  componentParams?: { [key: string]: any };
  componentProviders?: StaticProvider[];
  componentInjector?: Injector;
  footerComponent?: any;
  footerComponentParams?: { [key: string]: any };
}

export interface ModalRetVal<CloseType, BodyComponent, FooterComponent> {
  modalRef: BsModalRef<ModalComponent<BodyComponent, FooterComponent>>;
  closeValue$: Observable<CloseType>;
}

interface ISize { height?: number, width?: number }

@UntilDestroy()
@Injectable({ providedIn: 'root' })
export class ModalService {

  static MESSAGE_MODAL_SIZE = { height: 230, width: 550 };
  static ERROR_MODAL_SIZE = { height: 290, width: 550 };
  static ERROR_MODAL_SIZE_WARNING = { height: 240, width: 550 };

  constructor(private bsModalService: BsModalService, private modalManagerService: ModalManagerService, private clf: ComponentLoaderFactory) {
  }

  show<CloseType = any, BodyComponent = any, FooterComponent = any>(component: Type<ModalBody>, config?: IModalOptions): ModalRetVal<CloseType, BodyComponent, FooterComponent> {

    if (!config.nonModal) {
      config.minimizable = false;
    }

    // AR: jdaup nema take features
    config.minimizable = false;
    config.maximizable = false;

    if (config.height) { config.height = Math.min(window.innerHeight, config.height); }
    if (config.width) { config.width = Math.min(window.innerWidth, config.width); }

    if (!config.dragPosition && config.height && config.width) {
      config.dragPosition = {
        // AR: toto stackovanie nefunguje dobre (lebo sa tam kratkodobo objavuju gui bliocking dialogy)
        // nedavam to tam, ani v starom to nebolo
        y: (window.innerHeight - config.height) / 2 /*+ 10 * this.modalNo*/,
        x: (window.innerWidth - config.width) / 2 /*+ 10 * this.modalNo*/,
      };
    }

    let initialState: any = pick(config, [
      'width', 'height', 'componentParams', 'componentProviders', 'componentInjector', 'footerComponent', 'footerComponentParams', 'closable',
      'titleCode', 'title', 'resizable', 'minimizable', 'maximizable', 'center', 'dragPosition', 'movedByUser'
    ]);
    initialState = omitBy(initialState, (val) => val == null);
    initialState.component = component;
    const closeValue$ = initialState.closeValue$ = config.reusedCloseValue$ || new Subject<CloseType>();

    const modalOptions: ModalOptions<any> = {
      backdrop: false,
      animated: false,
      ignoreBackdropClick: true,
      keyboard: false,
      ...config,
      initialState,
      // class: `${config.class || ''} ${config.center ? 'modal-center' : 'modal-right'}`
      class: `${config.class || ''} modal-center modal-page`,
    };

    if (config.nonModal) {
      // ignore closing windows on window:popstate
      modalOptions.closeInterceptor = () =>
        new Promise((resolve, reject) => (this.bsModalService as any).lastDismissReason == 'browser-back-navigation-clicked' ? reject('back') : resolve());
    }

    const backdrop = (config.nonModal || config.backdrop == false) ? null : this.showBackdrop();
    const modalRef: BsModalRef<ModalComponent> = this.bsModalService.show(ModalComponent, modalOptions);

    // (modalRef as any)._backdropRef = backdrop;
    modalRef.onHide.pipe(take(1)).subscribe(() => {
      this.bsModalService.removeBackdrop(); //AR: when I have scrollable body, modal-open stays there
      backdrop && backdrop.destroy();
      setTimeout(() => {
        this.modalManagerService.focusPrevious();
      }, 0);
    });
    // AR: override setClass to append to previous classes , cause we use this also from other parts of app
    (modalRef as any)._setClass = modalRef.setClass;
    (modalRef as any).setClass = function (className) {
      this._prevClasses = `${this._prevClasses || modalOptions.class} ${className}`;
      this._setClass(this._prevClasses);
    };

    if (config.nonModal) {
      const modalSelector = this.modalManagerService.getModalClass(modalRef);
      modalRef.setClass(`non-modal-dialog ${modalSelector}`);
      this.modalManagerService.focus(modalRef);
    }

    return { modalRef, closeValue$ };
  }

  private showBackdrop(): ComponentRef<ModalBackdropComponent> {

    return this.clf.createLoader<ModalBackdropComponent>()
      .attach(ModalBackdropComponent)
      .to('body')
      .show();
  }

  public error(message: string, isCode?: boolean, isHtml?: boolean, size?: ISize) {
    const height = size?.height || ModalService.MESSAGE_MODAL_SIZE.height;
    const width = size?.width || ModalService.MESSAGE_MODAL_SIZE.width;
    const { closeValue$ } = this.show<boolean>(MessageDialogBodyComponent, {
      componentParams: { message, type: 'error', isCode, isHtml },
      footerComponent: MessageDialogFooterComponent,
      footerComponentParams: { onlyOkButton: true },
      titleCode: 'error',
      minimizable: false,
      maximizable: false,
      center: true,
      class: 'alert alert-error',
      height,
      width
    });

    return closeValue$;
  }

  public question(message: string, isCode?: boolean, isHtml?: boolean, titleCode?: string, size?: ISize, footerParams?: {
    confirmCode?: string, discardCode?: string, onlyOkButton?: boolean
  }) {
    const height = size?.height || ModalService.MESSAGE_MODAL_SIZE.height;
    const width = size?.width || ModalService.MESSAGE_MODAL_SIZE.width;
    const { closeValue$ } = this.show<boolean>(MessageDialogBodyComponent, {
      componentParams: { message, type: 'question', isCode, isHtml },
      footerComponent: MessageDialogFooterComponent,
      footerComponentParams: footerParams || {},
      titleCode: titleCode || 'question',
      minimizable: false,
      maximizable: false,
      center: true,
      class: 'alert alert-question',
      height,
      width
    });

    return closeValue$;
  }

  public questionWithCancel(message: string, isCode?: boolean, isHtml?: boolean, titleCode?: string, size?: ISize) {
    const height = size?.height || ModalService.MESSAGE_MODAL_SIZE.height;
    const width = size?.width || ModalService.MESSAGE_MODAL_SIZE.width;
    const { closeValue$ } = this.show<boolean>(MessageDialogBodyComponent, {
      componentParams: { message, type: 'question', isCode, isHtml },
      footerComponent: DialogWithCancelFooterComponent,
      footerComponentParams: {},
      titleCode: titleCode || 'question',
      minimizable: false,
      maximizable: false,
      center: true,
      class: 'alert alert-question',
      height,
      width
    });

    return closeValue$;
  }

  public message(message: string, isCode?: boolean, isHtml?: boolean, size?: ISize) {
    const height = size?.height || ModalService.MESSAGE_MODAL_SIZE.height;
    const width = size?.width || ModalService.MESSAGE_MODAL_SIZE.width;
    const { closeValue$ } = this.show<boolean>(MessageDialogBodyComponent, {
      componentParams: { message, type: 'message', isCode, isHtml },
      footerComponent: MessageDialogFooterComponent,
      footerComponentParams: { onlyOkButton: true },
      titleCode: 'message',
      minimizable: false,
      maximizable: false,
      center: true,
      class: 'alert alert-info',
      height,
      width
    });

    return closeValue$;
  }

  public messageNoButtons(message: string, isCode?: boolean, isHtml?: boolean, size?: ISize) {
    const height = size?.height || ModalService.MESSAGE_MODAL_SIZE.height;
    const width = size?.width || ModalService.MESSAGE_MODAL_SIZE.width;
    const { modalRef } = this.show<boolean>(MessageDialogBodyComponent, {
      componentParams: { message, type: 'message', isCode, isHtml },
      titleCode: 'message',
      minimizable: false,
      maximizable: false,
      center: true,
      closable: false,
      class: 'alert alert-info',
      height,
      width
    });

    return modalRef;
  }

}
