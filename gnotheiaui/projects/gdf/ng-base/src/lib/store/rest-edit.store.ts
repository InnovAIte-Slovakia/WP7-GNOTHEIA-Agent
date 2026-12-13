import { HttpContext } from '@angular/common/http';
import { HANDLE_201_REDIRECT_HEADERS, NO_201_REDIRECT, NO_JSON_SCHEMA_VALIDATION } from '@gjax/ng-core';
import { Uri } from '@gjax/uri';
import { firstValueFrom } from 'rxjs';
import { IRestWriteComponentStore } from '../components/grid/form-editor-rest-store.directive';
import { ExtendedComponentStore } from './extended-component.store';
import { FormEditorState, RestState } from './interfaces';
import { IRestStoreConf, RestStore } from './rest.store';


export type RestEditState<RestItem = any> = RestState<RestItem>

export interface IRestEditStoreConf extends IRestStoreConf {
  idProp: string;
  reloadOnSave?: boolean;
  transformCreateItem?: (any) => any;
  transformUpdateItem?: (any) => any;
  onCreated?: (any) => any;
  onDeleted?: (any) => any;
  onUpdated?: (any) => any;
  editorStatePath: string;
  closeOnSubmit?: boolean;
  customCreateHttpCall?: (url, body, opts) => Promise<any>;
  customUpdateHttpCall?: (url, body, opts) => Promise<any>;
  customDeleteHttpCall?: (url) => Promise<any>;
}

export class RestEditStore<S, T extends RestEditState = RestEditState<S>, ParentState = any> extends RestStore<S, T, ParentState>
  implements IRestWriteComponentStore, Required<IRestEditStoreConf> {

  public reloadOnSave = true;

  editorStatePath: string;
  closeOnSubmit = false;
  createHeaders: any;
  updateHeaders: any;
  redirectHeaders: any;

  transformCreateItem: (any: any) => any;
  transformUpdateItem: (any: any) => any;
  onCreated: (any: any) => any;
  onDeleted: (any: any) => any;
  onUpdated: (any: any) => any;
  customCreateHttpCall: (url, body, opts) => Promise<any>;
  customUpdateHttpCall: (url, body, opts) => Promise<any>;
  customDeleteHttpCall: (url) => Promise<any>;

  constructor(parentStore: ExtendedComponentStore<any>, conf: IRestEditStoreConf, defaultState?: T) {
    super(parentStore, conf, (defaultState || { data: [], paging: { currentPage: 0, pageSize: 10, recordsCount: null } }) as T);
    this._initialState = this.get();
    Object.assign(this, conf);
  }

  public createItem = this.asyncEffect<S>(async (item) => {
    const context = new HttpContext().set(NO_201_REDIRECT, true); // nepotrebujem detail

    if (this.initialState.jsonSchemaValidation === false) {
      context.set(NO_JSON_SCHEMA_VALIDATION, true);
    }

    const url = (this.initialState.useResolveSvcCtx === false) ? this.url : Uri.resolveSvcCtx(this.url);

    const data = this.transformCreateItem ? this.transformCreateItem(item) : item;
    const newData = await (this.customCreateHttpCall
      ? this.customCreateHttpCall(url, data, { context, headers: this.updateHeaders })
      : firstValueFrom(this.http.post(url, data, { context, headers: this.createHeaders })));

    if (this.initialState.closeOnNew === false) {
      this.updateEditorState('detail', newData);
    } else {
      this.updateEditorState('closed');
    }

    if (this.reloadOnSave) {
      const res = await this.getData({ recordsCount: null });
      this.patchState(res as T);
    }
    this.onCreated && this.onCreated(item);
  });

  public updateItem = this.asyncEffect<S>(async (item) => {
    const context = new HttpContext()
      .set(NO_201_REDIRECT, false)
      .set(HANDLE_201_REDIRECT_HEADERS, this.redirectHeaders);

    if (this.initialState.jsonSchemaValidation === false) {
      context.set(NO_JSON_SCHEMA_VALIDATION, true);
    }

    const url = (this.initialState.useResolveSvcCtx === false) ? `${this.url}${item[this.idProp]}` : Uri.resolveSvcCtx(`${this.url}${item[this.idProp]}`);

    const data = this.transformUpdateItem ? this.transformUpdateItem(item) : item;
    let updatedData = await (this.customUpdateHttpCall
      ? this.customUpdateHttpCall(url, data, { context, headers: this.updateHeaders })
      : firstValueFrom(this.http.post(url, data, { context, headers: this.updateHeaders })));

    if (this.transformGetItem) {
      updatedData = await this.transformGetItem(updatedData);
    }

    this.updateEditorState(this.closeOnSubmit ? 'closed' : 'detail', updatedData);
    if (this.reloadOnSave) {
      const res = await this.getData({});
      this.patchState(res as T);
    }
    this.onUpdated && this.onUpdated(item);
  });

  public deleteItem = this.asyncEffect<S>(async (item) => {
    const url = (this.initialState.useResolveSvcCtx === false) ? `${this.url}${item[this.idProp]}` : Uri.resolveSvcCtx(`${this.url}${item[this.idProp]}`);
    await (this.customDeleteHttpCall ? this.customDeleteHttpCall(url) : firstValueFrom(this.http.delete(url)));

    if (this.reloadOnSave) {
      const res = await this.getData({});
      this.patchState(res as T);
    }
    this.onDeleted && this.onDeleted(item);
  });

  public override onErrorWithEmpty(e: Error) {
    return this.parentStore.onErrorWithEmpty(e);
  }

  protected updateEditorState(mode, updatedData?) {
    let editorState = this.parentState[this.editorStatePath] as FormEditorState;
    editorState = { ...editorState, mode, isEditing: false, readOnly: true };
    if (updatedData) {
      editorState.formValue = editorState.formOrig = updatedData;
    }
    this.parentStore.patchState({ [this.editorStatePath]: editorState });
  }

}
