import { Injectable } from '@angular/core';
import { IPageState } from '@gdf/ng-base/store/interfaces';
import { PageStore } from '@gdf/ng-base/store/page.store';

export type ExplainRequestDialogQueryParams = {
  data: any;
}

export interface ExplainRequestDialogPageState extends IPageState<any, ExplainRequestDialogQueryParams> {
  data: any,
}

@Injectable()
export class ExplainRequestDialogPageStore extends PageStore<ExplainRequestDialogPageState> {

  constructor() {
    super((defaultState) => ({ ...defaultState, data: {} }));
  }

  public updateForm = this.formUpdater('data');

  protected async initPage(): Promise<any> {
    //
  }

}

