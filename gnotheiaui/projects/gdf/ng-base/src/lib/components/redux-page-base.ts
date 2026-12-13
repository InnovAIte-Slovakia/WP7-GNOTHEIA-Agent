// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import {
  ChangeDetectorRef, ContentChildren, Directive, ElementRef, HostBinding,
  HostListener, InjectionToken, Input, OnInit, QueryList, ViewChildren, inject, isDevMode
} from '@angular/core';
import { NgModel } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { ICheckDirty } from '@gjax/ng-core';
import { deepDiff } from '@gjax/ng-core/deep-diff';
import { TranslateService } from '@gjax/ng-translate';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { BehaviorSubject } from 'rxjs';
import { BreadcrumbsService } from '../services/breadcrumbs.service';
import { FormatterService } from '../services/formatter.service';
import { IPageState } from '../store/interfaces';
import { PageStore } from '../store/page.store';
import { ModalComponent } from './modal/modal.component';

let ID = 0;

export interface IBreadcrumbItem {
  label: string;
  url?: string;
  queryParams?: any;
  hidden?: boolean;
}

export interface IFieldWrapper { model: NgModel, elemRef: ElementRef, name: string }

export const FIELD_WRAPPER = new InjectionToken<IFieldWrapper>('field-wrapper');

export interface ReduxPageConfig { isLocal: boolean, checkDirtyBeforeUnload: boolean; }
export const REDUX_PAGE_CONFING = new InjectionToken<ReduxPageConfig>('redux-page-config');

@UntilDestroy()
@Directive()
// tslint:disable-next-line:directive-class-suffix max-line-length
export abstract class ReduxPage<S extends IPageState, T extends PageStore<S>> implements OnInit, ICheckDirty {

  public state: S;

  private _componentId = ++ID;

  protected _subs = [];

  private isDialog = false;
  public modalComponent: ModalComponent; // for future use

  @HostBinding('class')
  get _class(): string {
    return this.modalComponent ? 'redux-page redux-page-as-modal' : 'redux-page';
  }

  @ViewChildren(NgModel)
  private childFormModels: QueryList<NgModel>;
  @ViewChildren(NgModel, { read: ElementRef })
  private childFormElements: QueryList<ElementRef>;

  @ViewChildren(FIELD_WRAPPER)
  private childFieldWrappers: QueryList<IFieldWrapper>;

  @ContentChildren(NgModel, { descendants: true })
  private templateChildFormModels: QueryList<NgModel>;
  @ContentChildren(NgModel, { read: ElementRef, descendants: true })
  private templateChildFormElements: QueryList<ElementRef>;

  protected formatters = inject(FormatterService);

  private titleInitialized = false;
  private _pageTitle: string;
  protected initialPageTitle: string;
  @Input() set pageTitle(pageTitle) {
    this._pageTitle = pageTitle;
    if (this.titleInitialized) {
      this.updateTitle(pageTitle, this.breadcrumbs);
    }
  }
  get pageTitle() {
    return this._pageTitle || this.initialPageTitle;
  }

  private _breadcrumbs: IBreadcrumbItem[];
  protected initialBreadcrumbs: IBreadcrumbItem[];
  @Input() set breadcrumbs(breadcrumbs: IBreadcrumbItem[]) {
    this._breadcrumbs = breadcrumbs;
    if (this.titleInitialized) {
      this.updateTitle(this.pageTitle, breadcrumbs);
    }
  }
  get breadcrumbs() {
    return this._breadcrumbs || this.initialBreadcrumbs;
  }

  private _isLocal = inject(REDUX_PAGE_CONFING).isLocal;
  private checkDirtyBeforeUnload = inject(REDUX_PAGE_CONFING).checkDirtyBeforeUnload;

  private elemRef: ElementRef<HTMLElement> = inject(ElementRef);

  public store: T = inject(PageStore<S>) as T;
  public cd = inject(ChangeDetectorRef);
  protected route = inject(ActivatedRoute);
  protected title = inject(Title);
  protected i18n = inject(TranslateService);
  protected breadcrumbsService = inject(BreadcrumbsService);

  // AR: keeping this params for backward compatibility
  constructor();
  /** @deprecated no need to call super with all params, we usae now inject()*/
  constructor(store: T, cd: ChangeDetectorRef, route: ActivatedRoute, title: Title, i18n: TranslateService)
  constructor(store?: T, cd?: ChangeDetectorRef, route?: ActivatedRoute, title?: Title, i18n?: TranslateService) {
    this.store.state$
      .pipe(untilDestroyed(this))
      .subscribe((s) => {
        this.onPageStateChange(this.state, s);
        this.state = s;
        this.cd.markForCheck();
      });
    this.store.page = this; // inject so store has access to modalComponent (if page is opened as modal)

    // if page is not loaded by standard router, but as modal
    // wnd fakes the route dependency
    const queryParams = { ...((this.route.queryParams as BehaviorSubject<any>)?.value || {}) };
    delete queryParams.h; // widnow hash // if object is not spread, delte is not possible
    const routeParams = { ...((this.route.params as BehaviorSubject<any>)?.value || {}) };
    const routeData = { ...((this.route.data as BehaviorSubject<any>)?.value || {}) };
    this.store.updatePageArgs({ queryParams, routeParams, routeData });

    this.elemRef = inject(ElementRef);
  }

  @HostListener('window:beforeunload', ['$event'])
  protected beforeUnload(evt: Event) {
    if (this.checkDirtyBeforeUnload && this.state.dirty) {
      evt.preventDefault();
      return this.i18n.translate('msgUnsavedChangesHtml').replace('<br>', ' ');
    }
  }

  public ngOnInit() {
    this.updateTitle(this.pageTitle, this.breadcrumbs);
    this.titleInitialized = true;
  }

  private onPageStateChange(oldState: S, newState: S) {
    if (!this._isLocal || !isDevMode()) {
      return;
    }
    const changes = deepDiff(oldState || {}, newState, true);
    console.log(`${this.constructor.name} #${this._componentId}`, 'New state', newState, 'Diff state', changes);
  }

  public get isDirty(): boolean {
    return this.state?.dirty;
  }

  private appTitle = this.i18n.translate('applicationTitle');

  private updateTitle(pageTitle: string, breadcrumbs: IBreadcrumbItem[]) {
    if (this.isDialog) {
      this.modalComponent.title = pageTitle || breadcrumbs.slice(0).pop()?.label;
      setTimeout(() => this.modalComponent.cd.markForCheck(), 0);
    } else {
      if (breadcrumbs?.length) {
        const reversed = breadcrumbs.slice(0).reverse().map(({ label }) => this.i18n.hasKey(label) ? this.i18n.translate(label) : label);
        if (pageTitle) {
          if (pageTitle.startsWith(reversed[0])) {
            reversed[0] = pageTitle;
          } else {
            reversed.unshift(pageTitle);
          }
        }
        pageTitle = reversed.join(' | ');
      }
      this.title.setTitle(pageTitle ? `${pageTitle} - ${this.appTitle}` : this.appTitle);
      this.breadcrumbsService.updateBreadcrumbs(breadcrumbs);
    }
  }

  public refreshTitle() { // called by KeepLastPagesRouteReuseService
    this.updateTitle(this.pageTitle, this.breadcrumbs);
  }


  protected focusFirstInvalidField() {
    const elemRef = this.getInvalidField();
    if (!elemRef) { return; }
    let nativeElement = elemRef.nativeElement;
    if (nativeElement.tagName === 'NG-SELECT') {
      nativeElement = nativeElement.querySelector('.ng-input > input');
    }
    nativeElement && nativeElement.focus();
  }

  private getInvalidField() {
    let firstInvalidModel = this.childFormModels.find((fcn) => fcn.invalid && !fcn.isDisabled);
    if (firstInvalidModel) {
      const idx = this.childFormModels.toArray().indexOf(firstInvalidModel);
      return this.childFormElements.toArray()[idx];
    }
    firstInvalidModel = this.templateChildFormModels.find((fcn) => fcn.invalid && !fcn.isDisabled);
    if (firstInvalidModel) {
      const idx = this.templateChildFormModels.toArray().indexOf(firstInvalidModel);
      return this.templateChildFormElements.toArray()[idx];
    }

    const invalidFieldWrapper = this.childFieldWrappers.find(({ model }) => model?.invalid);
    if (invalidFieldWrapper) {
      return invalidFieldWrapper.elemRef;
    }

    // AR: ak sa nic nenaslo, skus este elemtn najst
    let e = this.elemRef.nativeElement.querySelector<HTMLInputElement>('input.ng-invalid:not(:disabled)');
    if (e) {
      return { nativeElement: e };
    }
    e = this.elemRef.nativeElement.querySelector<HTMLInputElement>('ng-select.ng-invalid input');
    if (e) {
      return { nativeElement: e };
    }

    return null;
  }
}
