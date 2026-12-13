import { CdkDrag, CdkDragEnd } from '@angular/cdk/drag-drop';
import {
  AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ComponentRef,
  ElementRef,
  HostBinding, HostListener, InjectionToken, Injector, Input, OnChanges, QueryList,
  SimpleChanges, StaticProvider, Type, ViewChild, ViewChildren,
  forwardRef
} from '@angular/core';
import { isUndefined } from 'lodash-es';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { PopoverDirective } from 'ngx-bootstrap/popover';
import { Subject, of } from 'rxjs';
import { ModalComponentRefDirective } from '../../directives/modal.directive';
import { ModalManagerService } from '../../services/modal-manager.service';

interface Point {
  x: number;
  y: number;
}

export const DEFAULT_DIALOG_WIDTH = 1200; // malo by to pokryt najpouzivanie podla GS stats
export const DEFAULT_DIALOG_HEIGHT = 800;

export class ModalBody<ModalCloseType = any> {
  isDialog: boolean;
  bsModalRef: BsModalRef<ModalComponent>;
  modalComponent: ModalComponent<any, any, ModalCloseType>;
  footerComponentInstance: any;
}

export class ModalFooter {
  bsModalRef?: BsModalRef<ModalComponent>;
  modalComponent?: ModalComponent;
  bodyComponentInstance?: any;
}

export const IS_MODAL = new InjectionToken<boolean>('is-modal');

@Component({
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: ModalComponent, useExisting: forwardRef(() => ModalComponent) }],
  standalone: false
})
export class ModalComponent<BodyComponent = any, FooterComponent = any, RetVal = any> implements AfterViewInit, OnChanges {
  @ViewChild(CdkDrag) cdkDrag: CdkDrag;

  @ViewChild('popover')
  public popoverRef: PopoverDirective;

  @Input() x = 0;
  @Input() y = 0;
  @Input() px = 0;
  @Input() py = 0;
  // @Input() minWidth = 350;
  // @Input() minHeight = 150;
  @Input() width = DEFAULT_DIALOG_WIDTH;
  @Input() height = DEFAULT_DIALOG_HEIGHT;
  @Input() resizable = true;
  @Input() minimizable = true;
  @Input() maximizable = true;
  @Input() center = false;
  @Input() closable = true;

  public component: Type<BodyComponent>;
  public componentParams: any;
  public componentProviders: StaticProvider[];
  public componentInjector: Injector;
  public footerComponent: Type<FooterComponent>;
  public footerComponentParams: any;
  @Input() public title: string;
  @Input() public titleCode: string;
  public movedByUser = false;

  public content: BodyComponent;
  public footerContent: FooterComponent;

  public closeValue$: Subject<RetVal>;

  private closeValue: RetVal = null; // can be used to set default closeValue$ if not provided to close()
  public setReturnValue(val: RetVal) {
    this.closeValue = val;
  }

  @ViewChildren(ModalComponentRefDirective) componentRefs: QueryList<ModalComponentRefDirective>;
  @ViewChild('modalWrapper') modalWrapper: ElementRef<HTMLDivElement>;
  confirmModalClose: any = () => of(true);

  get maxHeight() {
    return window.innerHeight;
  }

  get maxWidth() {
    return window.innerWidth;
  }

  get minHeight() {
    return 120; // random min number to show at leaset something
  }

  get minWidth() {
    return 200;
  }

  draggingCorner: boolean;
  resizer: any;

  dragPosition = {
    x: this.x,
    y: this.y
  };

  private oldConstraints: {
    dragPosition: Point;
    width: number;
    height: number;
  };

  @HostBinding('class.maximized') maximized = false;
  @HostBinding('class.minimized') minimized = false;

  constructor(
    public modalManagerService: ModalManagerService,
    public bsModalRef: BsModalRef,
    public bsModalService: BsModalService,
    public cd: ChangeDetectorRef,
    private _elementRef: ElementRef,
    private injector: Injector
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    if ('width' in changes || 'height' in changes) {
      this.resize();
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(e) {
    if (this.maximized) {
      this.setMaxSize();
    } else {
      if (this.width > this.maxWidth || this.height > this.maxHeight) {
        this.resize(this.width, this.height); // to apply min max
      }
      if ((this.dragPosition.y + this.height) > this.maxHeight) {
        this.dragPosition = { y: Math.max(this.maxHeight - this.height, 0), x: this.dragPosition.x };
      }
      if ((this.dragPosition.x + this.width) > this.maxWidth) {
        this.dragPosition = { x: Math.max(this.maxWidth - this.width, 0), y: this.dragPosition.y };
      }
    }
  }

  @HostListener('mousedown', ['$event'])
  onMouseDown(e: MouseEvent) {
    this.modalManagerService.focus(this.bsModalRef, e);
  }

  public close(closeValue?: RetVal) {
    this.confirmModalClose().subscribe((canClose) => {
      if (!canClose) { return; }

      if (isUndefined(closeValue)) {
        this.closeValue$.next(this.closeValue);
      } else {
        this.closeValue$.next(closeValue);
      }
      this.closeValue$.complete();
      this.bsModalService.setDismissReason('');
      this.bsModalRef.hide();

    });
  }

  ngAfterViewInit(): void {
    this.loadComponent();
    this.resize();
    this.modalManagerService.focus(this.bsModalRef);
  }

  public minimize(force?: boolean) {
    this.minimized = force != null ? force : !this.minimized;
    this.modalManagerService.minimize(this.bsModalRef, this.minimized);

    this.cd.markForCheck();
  }

  public get isMinimized(): boolean {
    return this.minimized;
  }

  public revertMinimize() {
    this.minimize(false);
  }


  public bringToFront() {
    this.modalManagerService.focus(this.bsModalRef);
  }

  public maximize() {
    if (this.maximized) {
      this.restorePositionSize();
    } else {
      this.storePositionSize();
    }
    this.maximized = !this.maximized;
  }

  private restorePositionSize() {
    this.width = this.oldConstraints.width;
    this.height = this.oldConstraints.height;
    this.dragPosition = this.oldConstraints.dragPosition;
    this.resize();
  }

  private setMaxSize() {
    const boundryRect = this.getBoundryRect();

    this.width = boundryRect.width;
    this.height = boundryRect.height;
    this.dragPosition = {
      y: -30, // page title size
      x: 0
    };
    this.resize();
  }

  private storePositionSize() {
    this.oldConstraints = {
      dragPosition: this.dragPosition,
      width: this.width,
      height: this.height
    };

    this.setMaxSize();
  }

  private loadComponent() {
    let bodyComponentRef: ComponentRef<any>;
    let footerComponentRef: ComponentRef<any>;

    if (this.component) {
      const viewContainerRef = this.componentRefs.toArray()[0].viewContainerRef;
      viewContainerRef.clear();

      const providers = (this.componentProviders || []).concat([{ provide: IS_MODAL, useValue: true }]);
      const injector = Injector.create({ providers, parent: this.componentInjector || this.injector });
      bodyComponentRef = viewContainerRef.createComponent(this.component, { injector });

      if (!this.title && !this.titleCode) {
        this.title = bodyComponentRef.instance.pageTitle;
      }
    }

    if (this.footerComponent) {
      const viewContainerRef = this.componentRefs.toArray()[1].viewContainerRef;
      viewContainerRef.clear();
      footerComponentRef = viewContainerRef.createComponent(this.footerComponent);

      Object.assign(footerComponentRef.instance, {
        ...(this.footerComponentParams || {}),
        bsModalRef: this.bsModalRef,
        modalComponent: this,
        bodyComponentInstance: bodyComponentRef && bodyComponentRef.instance
      });
      footerComponentRef.changeDetectorRef.markForCheck(); // AR: needed?
      this.footerContent = footerComponentRef.instance;
    }

    Object.assign(bodyComponentRef.instance, {
      ...(this.componentParams || {}),
      isDialog: true,
      bsModalRef: this.bsModalRef,
      modalComponent: this,
      footerComponentInstance: footerComponentRef && footerComponentRef.instance
    });
    bodyComponentRef.changeDetectorRef.markForCheck(); // AR: needed?
    this.content = bodyComponentRef.instance;

  }

  topResize(offsetX: number, offsetY: number) {
    this.y += offsetY;
    this.height -= offsetY;

    return 2; // posuva sa okno vertikalne
  }
  leftResize(offsetX: number, offsetY: number) {
    this.x -= offsetX;
    this.width -= offsetX;
    return 1; // posuva sa okno horizontalne
  }
  rightResize(offsetX: number, offsetY: number) {
    this.width += offsetX;
    return 0;
  }
  bottomResize(offsetX: number, offsetY: number) {
    this.height += offsetY;
    return 0;
  }

  topLeftResize(offsetX: number, offsetY: number) {
    this.width -= offsetX;
    this.height -= offsetY;
    this.y += offsetY;
    this.x += offsetX;
    return 3; // posuva sa okno aj veriklne aj horizontalne
  }

  topRightResize(offsetX: number, offsetY: number) {
    this.width += offsetX;
    this.height -= offsetY;
    this.y += offsetY;
    return 2; // posuva sa okno vertikalne
  }

  bottomLeftResize(offsetX: number, offsetY: number) {
    this.width -= offsetX;
    this.height += offsetY;
    this.x += offsetX;
    return 1; // posuva sa okno horizontalne
  }

  bottomRightResize(offsetX: number, offsetY: number) {
    this.width += offsetX;
    this.height += offsetY;
    return 0;
  }

  onCornerClick(event: MouseEvent, resizer?: any) {
    this.draggingCorner = true;
    this.px = event.clientX;
    this.py = event.clientY;
    this.resizer = resizer;
    event.preventDefault();
    event.stopPropagation();
  }

  @HostListener('document:mousemove', ['$event'])
  onCornerMove(event: MouseEvent) {
    if (!this.draggingCorner) {
      return;
    }

    const boundryPosition = this.checkBoundry({ x: event.clientX, y: event.clientY });

    let offsetX = boundryPosition.x - this.px;
    let offsetY = boundryPosition.y - this.py;

    const step = this.resizer(offsetX, offsetY);

    const { minWidth, minHeight, maxHeight, maxWidth } = this;
    if (this.width < minWidth) {
      offsetX -= (minWidth - this.width);
      this.width = minWidth;
    } else if (this.width > maxWidth) {
      offsetX -= (this.width - maxWidth);
      this.width = maxWidth;
    }

    if (this.height < minHeight) {
      offsetY -= (minHeight - this.height);
      this.height = minHeight;
    } else if (this.height > maxHeight) {
      offsetY -= (this.height - maxHeight);
      this.height = maxHeight;
    }

    this.px = boundryPosition.x;
    this.py = boundryPosition.y;

    this.resize();
    // calc position
    if (step) {
      let positionX = this.dragPosition.x;
      let positionY = this.dragPosition.y;

      if (step & 1) { // width to left
        positionX = positionX + offsetX;
      }
      if (step & 2) { // height to top
        positionY = positionY + offsetY;
      }

      this.dragPosition = {
        x: positionX,
        y: positionY
      };
    }
  }

  public resize(width?, height?) {
    if (width != null) { this.width = Math.max(Math.min(width, this.maxWidth), this.minWidth); }
    if (height != null) { this.height = Math.max(Math.min(height, this.maxHeight), this.minHeight); }

    this.modalManagerService.resize(this._elementRef.nativeElement, {
      width: this.width,
      height: this.height
    });
  }

  public recenter() {
    this.dragPosition = {
      y: (window.innerHeight - this.height) / 2,
      x: (window.innerWidth - this.width) / 2,
    };
    this.cd.markForCheck();
  }

  @HostListener('document:mouseup', ['$event'])
  onCornerRelease(event: MouseEvent) {
    this.draggingCorner = false;
  }

  dragEnd(event: CdkDragEnd) {
    this.movedByUser = true;
    this.dragPosition = event.source.getFreeDragPosition();
  }

  public checkBoundry({ x, y }: Point): Point {
    const rect = this.getBoundryRect();

    if (x < rect.left) {
      x = rect.left;
    }
    if (x > rect.right) {
      x = rect.right;
    }
    if (y > rect.bottom) {
      y = rect.bottom;
    }
    if (y < rect.top) {
      y = rect.top;
    }

    return { x, y };
  }

  private getBoundryRect(selector?: string) {
    const boundryElement = document.getElementsByClassName(selector || 'dialog-target')[0];
    return boundryElement && boundryElement.getBoundingClientRect();
  }
}
