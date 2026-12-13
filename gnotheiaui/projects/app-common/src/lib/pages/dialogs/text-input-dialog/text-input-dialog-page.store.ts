import { Injectable } from '@angular/core';
import { IPageState } from '@gdf/ng-base/store/interfaces';
import { PageStore } from '@gdf/ng-base/store/page.store';

export type TextInputDialogQueryParams = {
  titleCode?: string;
  labelCode?: string;
  data: any;
}

export interface TextInputDialogPageState extends IPageState<any, TextInputDialogQueryParams> {
  data: any,
}

@Injectable()
export class TextInputDialogPageStore extends PageStore<TextInputDialogPageState> {

  constructor() {
    super((defaultState) => ({ ...defaultState, data: {} }));
  }

  public updateForm = this.formUpdater('data');

  protected async initPage(): Promise<any> {
    //
  }

}

