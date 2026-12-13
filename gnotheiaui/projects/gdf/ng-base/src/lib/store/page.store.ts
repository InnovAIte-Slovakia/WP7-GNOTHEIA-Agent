// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { InjectionToken, Optional, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ExtraModuleInjector, IFormValueChange, transactionUtil, updateState } from '@gjax/ng-core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { diff } from 'deep-diff';
import { isPlainObject } from 'lodash-es';
import { Observable, Subject, from } from 'rxjs';
import { catchError, filter, startWith } from 'rxjs/operators';
import { ReduxPage } from '../components/redux-page-base';
import { ExtendedComponentStore } from '../store/extended-component.store';
import { FormEditorState, IPageState, RestState } from '../store/interfaces';
import { IMemoryEditStoreConf, MemoryEditStore } from '../store/memory-edit.store';
import { IRestEditStoreConf, RestEditState, RestEditStore } from '../store/rest-edit.store';
import { IRestStoreConf, RestStore } from '../store/rest.store';
import getPagizeSizeKey from '../util/helper-page-size-key';
import { DeepPartial } from '../util/ts-helpers';

export interface PageStoreConfig { defaultPageSize: number }
export const PAGE_STORE_CONFING = new InjectionToken<PageStoreConfig>('page-store-config');

@UntilDestroy()
export abstract class PageStore<T extends IPageState> extends ExtendedComponentStore<T> {

  public page: ReduxPage<any, any>;
  protected router = ExtraModuleInjector.get<Router>(Router);

  pageStoreConfig = inject(PAGE_STORE_CONFING, { optional: true }) || { defaultPageSize: 10 };

  constructor(@Optional() getDefaultState?: (superDefaultState: IPageState) => T) {
    super((getDefaultState || ((s) => (s as T)))({ routeParams: {}, queryParams: {} }));
  }

  initError$ = new Subject<any>;

  public updatePageArgs = this.effectWithErrorHandling(({ routeParams, queryParams, routeData }: {
    routeParams: T['routeParams'], queryParams: T['queryParams'], routeData: T['routeData']
  }) => {
    this.patchState({ routeParams, queryParams, routeData } as T);
    transactionUtil.generateNewTid();
    return from(this.initPage()).pipe(catchError((e) => {
      this.initError$.next(e);
      throw e;
    }));
  }, true);

  protected abstract initPage(param?): Observable<any> | Promise<any>;

  protected formUpdater(path: string, onBeforeUpdate?: (state: T, change: IFormValueChange) => T,
    onAfterUpdate?: (state: T, change: IFormValueChange) => T) {
    return this.updater<IFormValueChange>((state, change) => {
      if ((change as any).path) {
        path = `${(change as any).path}.data`;
      } else {
        (change as any).path = path;
      }
      onBeforeUpdate && (state = onBeforeUpdate(state, change));
      let newState = updateState(state, { ...change, path, formName: null });
      onAfterUpdate && (newState = onAfterUpdate(newState, change));
      return newState;
    });
  }

  protected editorUpdater(path: string) {
    return this.updater<FormEditorState>((state, editorState) => ({ ...state, [path]: editorState }));
  }

  protected diff(data, dataOrig) {
    return diff(data, dataOrig, { normalize: this.normalize });
  }

  protected normalize(path, key, lhs, rhs) {
    if (isPlainObject(lhs) && lhs.code) {
      lhs = lhs.code;
    }
    if (isPlainObject(rhs) && rhs.code) {
      rhs = rhs.code;
    }

    return [
      lhs == null || lhs === '' ? null : lhs,
      rhs == null || rhs === '' ? null : rhs
    ];
  }

  public createRestStore<RI>(
    path: string,
    conf: IRestStoreConf,
    initState?: DeepPartial<RestState<RI>>,
    store?: new (...any) => RestStore<RI, RestState<RI>, T>
  ): RestStore<RI, RestState<RI>, T> {

    const pageSize = this.getPageSize(path);

    const _initState: RestState<any> = {
      ...initState,
      data: initState?.data || [],
      paging: { currentPage: 0, recordsCount: null, pageSize, ...(initState?.paging || {}) }
    };

    const restStore = store ? new store(this, conf, _initState) : (new RestStore<RI, RestState<RI>, T>(this, conf, _initState));

    restStore.state$
      .pipe(
        filter((restSt) => restSt != this.get()[path]),
        startWith(initState || restStore.initialState),
        untilDestroyed(this)
      )
      .subscribe((state) => this.patchState({ [path]: state } as any));

    restStore.select(({ paging }) => paging.pageSize)
      .pipe(untilDestroyed(this))
      .subscribe((size) => localStorage.setItem(getPagizeSizeKey(this.router.routerState.snapshot.url, path), `${size}`));
    // .subscribe((size) => localStorage.setItem(this.getPagizeSizeKey_old(path), `${size}`));


    this.select(((s) => s[path] as RestState<RI>))
      .pipe(untilDestroyed(this))
      .subscribe((newState) => restStore.setState(newState));

    this.state$
      .pipe(untilDestroyed(this))
      .subscribe((s) => restStore.setParentState(s));

    this.subStores.push(restStore);
    return restStore;
  }

  public createRestEditStore<RI>(
    path: string,
    conf: IRestEditStoreConf,
    initState?: DeepPartial<RestEditState<RI>>,
    store?: new (...any) => RestEditStore<RI, RestEditState<RI>, T>
  ): RestEditStore<RI, RestEditState<RI>, T> {
    return this.createRestStore(path, conf, initState, (store || RestEditStore) as new (...any) => RestStore<RI, RestState<RI>, T>) as RestEditStore<RI, RestEditState<RI>, T>;
  }

  public createMemoryStore(conf: IMemoryEditStoreConf): MemoryEditStore {

    const memoryStore = new MemoryEditStore(this, conf);

    this.state$
      .pipe(untilDestroyed(this))
      .subscribe((s) => memoryStore.setParentState(s));

    this.subStores.push(memoryStore);
    return memoryStore;
  }

  private getPageSize(path: string) {
    const key = getPagizeSizeKey(this.router.routerState.snapshot.url, path);
    return +localStorage.getItem(key) || this.pageStoreConfig.defaultPageSize;
  }

}
