import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { ExtraModuleInjector, NO_GUI_BLOCKING } from '@gjax/ng-core';
import { Uri } from '@gjax/uri';
import { merge } from 'lodash-es';
import { Subscription, firstValueFrom } from 'rxjs';
import { ExtendedComponentStore } from './extended-component.store';
import { IPaging, IRestReadComponentStore, RestState, UseSpringPagination } from './interfaces';

export interface IRestStoreConf {
  url: string;
  transformGetItem?: (any) => any;
  idProp?: string;
  canCallSvc?: () => boolean;
  queryHeaders?: { [key: string]: string };
  noPagination?: boolean;
}

export class RestStore<S, T extends RestState = RestState<S>, ParentState = any> extends ExtendedComponentStore<T> implements Required<IRestStoreConf>, IRestReadComponentStore {

  protected parentState: ParentState;

  protected _initialState: T;
  public get initialState() { return this._initialState; }

  protected http: HttpClient = ExtraModuleInjector.get(HttpClient);

  url: string;
  idProp: string;
  queryHeaders: { [key: string]: string };

  canCallSvc: () => boolean;
  transformGetItem: (any: any) => any;
  noPagination: boolean;

  constructor(protected parentStore: ExtendedComponentStore<any>, public conf: IRestStoreConf, defaultState: T) {
    super(defaultState);
    this._initialState = this.get();
    Object.assign(this, conf);
  }

  // public async getData(newOpt?: { query?: string, pageSize?: number, currentPage?: number, recordsCount?: number, sort?: string }): Promise<{ data: S[], paging: IPaging }> {
  //   const state = this.get();
  //   if (this.canCallSvc && !this.canCallSvc()) { return Promise.resolve({ data: state.data, paging: state.paging }); }

  //   // eslint-disable-next-line max-len
  //   let { query, sort, currentPage, pageSize, recordsCount } = merge({}, { query: state.query, sort: state.sort, ...state.paging }, newOpt);
  //   const paginationQuery = `limit(${pageSize + (recordsCount ? 0 : 1)},${currentPage * pageSize})`; // we ask for one more item if we dont know page size
  //   const urlQuery = [query, paginationQuery, sort].filter(Boolean).join('&');
  //   const url = Uri.setQuery(this.resolveCtx(this.url), urlQuery);
  //   this.patchState({ loading: true } as T);

  //   try {
  //     if (this._getDataSub) {
  //       this._getDataSub.unsubscribe();
  //       this._getDataSub = null;
  //     }
  //     const response = await new Promise<HttpResponse<S[]>>((resolve, reject) => {
  //       this._getDataSub = this.http.get<S[]>(url, { context: new HttpContext().set(NO_GUI_BLOCKING, true), observe: 'response' })
  //         .subscribe({
  //           next: resolve,
  //           error: (err) => { this._getDataSub = null, reject(err); },
  //           complete: () => this._getDataSub = null
  //         });
  //     });
  //     // const response = await firstValueFrom();
  //     let data = response.body;
  //     const hasMoreItems = !recordsCount && data.length > pageSize;
  //     hasMoreItems && data.pop();
  //     const serverSideCount = this.serverSideCount(response);

  //     if (serverSideCount != null) { // some services already return count in response, we dont know which...
  //       recordsCount = serverSideCount;
  //     }
  //     if (recordsCount == null) {
  //       recordsCount = (hasMoreItems ? null : currentPage * pageSize + data.length);
  //     }

  //     if (this.transformGetItem) {
  //       data = data.map(this.transformGetItem);
  //     }

  //     const paging = { pageSize, currentPage, recordsCount };
  //     return { data, paging };
  //   } catch (e) { this.patchState({ loading: false } as T); throw e; }
  // }

  _getDataSub: Subscription;
  // eslint-disable-next-line max-len
  public async getData(newOpt?: { query?: string, pageSize?: number, currentPage?: number, recordsCount?: number, sort?: string, hideLoading?: boolean }, clearRecordsCount?: boolean): Promise<{ data: S[], paging: IPaging }> {
    const state = this.get();

    if (this.canCallSvc && !this.canCallSvc()) { return Promise.resolve({ data: state.data, paging: state.paging }); }

    // eslint-disable-next-line max-len
    let { query, sort, currentPage, pageSize, useSpringPagination, recordsCount } = merge({}, { query: state.query, sort: state.sort, useSpringPagination: state.useSpringPagination, ...state.paging }, newOpt);

    if (clearRecordsCount) {
      recordsCount = null;
    }
    newOpt?.hideLoading || this.patchState({ loading: true } as T);

    try {
      let _response: any;
      let data: any;
      if (this._getDataSub) {
        this._getDataSub.unsubscribe();
        this._getDataSub = null;
      }

      if (!useSpringPagination) { // services return different response structures, so we need to handle them
        const paginationQuery = this.noPagination ? null : `limit(${pageSize + (recordsCount ? 0 : 1)},${currentPage * pageSize})`;
        // we ask for one more item if we dont know page size
        const urlQuery = [query, paginationQuery, sort].filter(Boolean).join('&');
        const url = Uri.setQuery(this.resolveCtx(this.url), urlQuery);
        _response = await new Promise<HttpResponse<S[]>>((resolve, reject) => {
          this._getDataSub = this.http.get<S[]>(url, { context: new HttpContext().set(NO_GUI_BLOCKING, true), observe: 'response', headers: this.queryHeaders })
            .subscribe({
              next: resolve,
              error: (err) => { this._getDataSub = null, reject(err); },
              complete: () => this._getDataSub = null
            });
        });
        data = _response.body;
        const hasMoreItems = !recordsCount && data.length > pageSize;
        hasMoreItems && data.pop();
        const serverSideCount = this.serverSideCount(_response);

        if (serverSideCount != null) { // some services already return count in response, we dont know which...
          recordsCount = serverSideCount;
        }
        if (recordsCount == null) {
          recordsCount = (hasMoreItems ? null : currentPage * pageSize + data.length);
        }
      }
      else {
        const paginationQuery = `page=${currentPage}&size=${pageSize}`;
        let sortQuery = sort;
        if (sort) {
          const sortParts = sort.match(/sort\(([+-])(.*)\)/); // rql format from AgGridComponent
          if (sortParts) {
            const [, dirAttr, sortAttr] = sortParts;
            sortQuery = `sort=${sortAttr}&direction=${dirAttr == '+' ? 'asc' : 'desc'}`;
          }
        }
        const urlQuery = [query, paginationQuery, sortQuery].filter(Boolean).join('&');
        const url = Uri.setQuery(this.resolveCtx(this.url), urlQuery);

        _response = await new Promise<HttpResponse<UseSpringPagination>>((resolve, reject) => {
          this._getDataSub = this.http.get<UseSpringPagination>(url, { context: new HttpContext().set(NO_GUI_BLOCKING, true), observe: 'response', headers: this.queryHeaders })
            .subscribe({
              next: resolve,
              error: (err) => { this._getDataSub = null, reject(err); },
              complete: () => this._getDataSub = null
            });
        });
        data = _response.body.content;
        if (_response.body.page.totalElements != null) {
          recordsCount = _response.body.page.totalElements;
        }
      }

      if (this.transformGetItem) {
        data = await Promise.all(data.map(this.transformGetItem));
      }

      const paging = { pageSize, currentPage, recordsCount };
      return { data, paging };
    } catch (e) { this.patchState({ loading: false } as T); throw e; }
  }

  serverSideCount(response: HttpResponse<S[]>) {
    const contentRange = response.headers.get('content-range');
    const [, range] = contentRange?.match(/\/([0-9]+)$/) || [];
    return range ? +range : null;
  }

  public async getDataCount(opt?: { hideLoading?: boolean }) {
    let { query } = this.get();
    query = [query, 'count()'].filter(Boolean).join('&');
    const url = Uri.setQuery(this.resolveCtx(this.url), query);
    opt?.hideLoading || this.patchState({ loading: true } as T);
    try {
      return await firstValueFrom(this.http.get<number>(url));
    } catch (e) { this.patchState({ loading: false } as T); throw e; }
  }

  public initLoad = this.asyncEffect<void>(async () => {
    const { data, paging } = await this.getData();
    this.patchState({ data, paging, loading: false } as T);
  });

  public queryChange = this.asyncEffect<string>(async (query) => {
    this.patchState({ query } as T);
    const { data, paging } = await this.getData({ query, recordsCount: null, currentPage: 0 }, true);
    this.patchState({ data, paging, loading: false } as T);
  });

  public pageChange = this.asyncEffect<number>(async (currentPage) => {
    this.setStateProp('paging.currentPage', currentPage);
    const { data, paging } = await this.getData({ currentPage });
    this.patchState({ data, paging, loading: false } as T);
  });

  public pageSizeChange = this.asyncEffect<number>(async (pageSize) => {
    this.setStateProp('paging.pageSize', pageSize);
    const { data, paging } = await this.getData({ pageSize, currentPage: 0 });
    this.patchState({ data, paging, loading: false } as T);
  });

  public sortChange = this.asyncEffect<string>(async (sort) => {
    this.patchState({ sort } as T);
    const { data, paging } = await this.getData({ sort });
    this.patchState({ data, paging, loading: false } as T);
  });

  public loadRecordsCount = this.asyncEffect<void>(async () => {
    if (this.canCallSvc && !this.canCallSvc()) { return; }
    const recordsCount = await this.getDataCount();
    const { paging } = this.get();
    this.patchState({ paging: { ...paging, recordsCount }, loading: false } as T);
  });

  public reload = this.asyncEffect<void>(async () => {
    const { data, paging } = await this.getData({}, true);
    this.patchState({ data, paging, loading: false } as T);
  });

  public setParentState(parentState: ParentState) {
    this.parentState = parentState;
  }

  public override onErrorWithEmpty(e: Error) {
    return this.parentStore.onErrorWithEmpty(e);
  }

  public loadDetail = this.asyncEffect<any>(async (item) => {
    this.patchState({ detail: null } as T);
    const detail = await firstValueFrom(this.http.get(this.resolveCtx(`${this.url}${item[this.idProp]}`)));
    this.patchState({ detail } as T);

  });

  private resolveCtx(url: string) {
    const useResolveSvcCtx = this.get().useResolveSvcCtx;
    return (useResolveSvcCtx === false) ? url : Uri.resolveSvcCtx(url);
  }

}
