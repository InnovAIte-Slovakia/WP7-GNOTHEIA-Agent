// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { EnvironmentInjector, Injectable, Injector, inject } from '@angular/core';
import { ActivatedRoute, Route, Router, RouterPreloader, Routes } from '@angular/router';
import { GuiBlockingService, InternalError, UserError } from '@gjax/ng-core';
import { BehaviorSubject, EMPTY, Observable, Subject, from, of } from 'rxjs';
import { catchError, shareReplay, switchMap, take, tap } from 'rxjs/operators';
import { DEFAULT_DIALOG_HEIGHT, DEFAULT_DIALOG_WIDTH, ModalComponent } from '../components/modal/modal.component';
import { CheckVersionService } from '../services/check-version.service';
import { ErrorService } from '../services/error.service';
import { IModalOptions, ModalService } from '../services/modal.service';

interface ModalObservable<T> extends Observable<T> {
  modalComponent$?: BehaviorSubject<ModalComponent>;
}

export interface OptsBase {
  dialogHeight?: number;
  dialogWidth?: number;
  dialogOpts?: IModalOptions;
}

export interface ModelessOpts extends OptsBase {
  preventMultipleInstancesByArgument?: string;
  [key: string]: any;
}

export interface ModalOpts extends OptsBase { }

export type ModalModalesOpts = ModelessOpts | ModalOpts;

@Injectable({ providedIn: 'root' })
export class WndService {

  preloader = inject(RouterPreloader);

  private instances: Array<{ instance: ModalComponent, pageArguments, modalObservable$: ModalObservable<any>, url: string }> = [];

  public getIntancesForDump() {
    return this.instances;
  }

  constructor(
    private modalService: ModalService,
    private errSvc: ErrorService,
    private router: Router,
    private guiBlocking: GuiBlockingService,
    private injector: Injector,
    private checkVersion: CheckVersionService
  ) { }

  public openInMain(url: string, pageArgs?: any): void {
    if (pageArgs) {
      //url = Uri.setQuery(url, pageArgs);
    }
    this.router.navigate([url], { queryParams: pageArgs });
  }

  public openModalDialog<T>(url: string, pageArgs?: any, opts?: ModalOpts) {
    return this.openDialog<T>(url, pageArgs, false, null, null, opts);
  }

  public openModelessDialog<T>(url: string, pageArgs?: any, opts?: ModelessOpts) {
    // AR: staci tento jeden parameter, toto 'preventMultipleInstances' je useless , vid stara impl
    let checkValue;
    if (opts && opts.preventMultipleInstancesByArgument && pageArgs && (checkValue = pageArgs[opts.preventMultipleInstancesByArgument])) {
      const obj = this.instances.find(({ pageArguments }) => pageArguments[opts.preventMultipleInstancesByArgument] == checkValue);
      if (obj) {
        obj.instance.isMinimized && obj.instance.revertMinimize();
        obj.instance.bringToFront();
        return obj.modalObservable$;
      }
    }
    return this.openDialog<T>(url, pageArgs, true, null, null, opts);
  }

  public replaceModelessDialog<T>(modalComponent: ModalComponent, url: string, pageArgs?: any) {
    // replacement for logic of 'movedByUser' & 'position' (vyhladavacky, nova karta...)
    const { closeValue$, movedByUser, dragPosition } = modalComponent;
    const retVal = modalComponent.bsModalRef.onHidden.pipe( // wait for close
      take(1),
      switchMap(() => this.openDialog<T>(url, pageArgs, true, closeValue$, movedByUser ? dragPosition : null)),
      catchError((err) => {
        this.errSvc.onFatal(err);
        return EMPTY;
      })
    );
    modalComponent.bsModalRef.hide();
    return retVal;
  }

  private openDialog<T>(url: string, pageArgs: any, nonModal: boolean, reusedCloseValue$?: Subject<any>, dragPosition?, opts?: ModalModalesOpts) {
    const { config } = this.router;
    // find routing

    const matchedRouter = this.findRouting(config, url);
    if (matchedRouter.length !== 1) {
      throw new InternalError(`Cannot resolve routing by given url ${url}`);
    }
    const route = matchedRouter[0];
    if (typeof route.loadChildren === 'string') {
      throw new InternalError(`Unexpected string for 'loadChildren': ${route.loadChildren}`);
    }

    const blockEvt = { id: `${Math.random()}`, method: null, url: null, soapMethodName: route.path };
    this.guiBlocking.block(blockEvt);

    // accessing private variable - instance of RouterConfigLoader
    // ng22: RouterConfigLoader.loadChildren returns a Promise (was Observable pre-ng20),
    // so the promise is wrapped into an Observable with from() before the tap/catchError chain
    const module$ = from((this.preloader as any).loader.loadChildren(this.injector, route) as Promise<{ routes: Route[]; injector: EnvironmentInjector }>).pipe(
      tap(() => this.guiBlocking.unblock(blockEvt)),
      catchError((err) => {
        this.guiBlocking.unblock(blockEvt);
        // if we have error in loading module, maybe it's because of new application version
        // check it, to display user correct error
        // (same code for main in app routing)
        return from(this.checkVersion.checkVersion(true))
          .pipe(
            catchError((e) => {
              console.error('check version failed', e);
              throw err; // throw orig err
            }),
            tap((isOk) => {
              throw (isOk ? err : new UserError('newVersionMsg', true, null, true));
            })
          ) as Observable<never>;
      })
    );

    // only one return value is expected
    const modalComponent$ = new BehaviorSubject<ModalComponent>(null);
    const retVal: ModalObservable<T> = module$.pipe(
      take(1),
      switchMap(({ routes: [{ component }], injector }: { routes: Route[]; injector: EnvironmentInjector }) => {
        const componentContructor = component;// as any as typeof ReduxPage<any, any, any>;

        const res = { componentContructor, injector };

        // if (componentContructor?.preloadEnums) {
        //   const routeSnapshot: any = { firstChild: { component: componentContructor }, queryParams: pageArgs }; // only this is used
        //   return combineLatest([
        //     of(res),
        //     from(this.preloadEnumsRouterResolve.resolve(routeSnapshot, null))
        //   ]);
        // }

        return of([res, null]);
      }),
      switchMap(([{ componentContructor, injector }, preloadEnums]) => {
        const modalConfig: IModalOptions = { nonModal };
        if (dragPosition) {
          modalConfig.dragPosition = dragPosition;
          modalConfig.movedByUser = true;
        }
        if (reusedCloseValue$) {
          modalConfig.reusedCloseValue$ = reusedCloseValue$;
        }
        modalConfig.componentInjector = injector;
        // AR: fake route, so redux-page component can retrieve pageArgs & preloadEnums in constructor
        modalConfig.componentProviders = [{
          provide: ActivatedRoute,
          useValue: Object.assign(new ActivatedRoute(), {
            queryParams: new BehaviorSubject(pageArgs),
            data: new BehaviorSubject({ preloadEnums }),
          })
        }];

        modalConfig.width = (opts?.dialogWidth || DEFAULT_DIALOG_WIDTH) + 8 + 25;
        modalConfig.height = (opts?.dialogHeight || DEFAULT_DIALOG_HEIGHT) + 33;
        if (opts.dialogOpts) {
          Object.assign(modalConfig, opts.dialogOpts);
        }

        const { closeValue$, modalRef } = this.modalService.show<T>(componentContructor as any, modalConfig);
        modalComponent$.next(modalRef.content);

        this.instances.push({ instance: modalRef.content, pageArguments: pageArgs || {}, modalObservable$: retVal, url });
        return reusedCloseValue$ || closeValue$;
      }),
      tap((/* closeVal */) => this.instances = this.instances.filter(({ instance }) => instance != modalComponent$.value)),
      shareReplay()
    );

    retVal.modalComponent$ = modalComponent$;
    return retVal;
  }

  private findRouting(config, link, curr = '/'): Routes {
    return config.reduce((c, r) => {
      const currPath = `${curr}${r.path}`;
      if (!link.startsWith(currPath)) {
        return c;
      }
      if (r.children) {
        return c.concat(this.findRouting(r.children, link, currPath));
      }

      if (currPath === link) {
        return c.concat(r);
      }

      return c;
    }, []);
  }

  public findWindowByArgs(args) {
    const obj = this.instances.find(({ pageArguments }) => this.hasAttributes(pageArguments, args));
    return obj && obj.instance;
  }

  /** Check ci dany<obj> obsahuje vsetky<attribs> s definovanymi hodnotami
   *
   * ex:
    - hasAttributes({ x: 1, y: 2 },  { x: 1})		--> true
    - hasAttributes({ x: 1, y: 2 },  { x: 1, y: 2})	--> true
    - hasAttributes({ x: 1, y: 2 },  { x: 2})		--> false
    - hasAttributes({ x: 1, y: 2 },  { x: 1, y: 3})	--> false
  */
  private hasAttributes = function (obj, attribs) {
    return Object.entries(attribs).every(([key, val]) => obj[key] && obj[key] === val);
  };

  // BUG_029085
  public getOpenedAttachmentWindow(uid): ModalComponent[] {
    return this.instances
      .filter(({ pageArguments }) => pageArguments.attachmentUID == uid || (pageArguments.attObj && pageArguments.attObj.TAttachment.$UID == uid))
      .map(({ instance }) => instance);
  }

  public getParamsByInstance(modalComponent: ModalComponent) {
    return this.instances.find(({ instance }) => instance == modalComponent);
  }
}
