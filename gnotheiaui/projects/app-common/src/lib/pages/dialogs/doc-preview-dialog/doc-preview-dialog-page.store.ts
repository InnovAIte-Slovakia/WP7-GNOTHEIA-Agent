import { Injectable } from '@angular/core';
import { IPageState } from '@gdf/ng-base/store/interfaces';
import { PageStore } from '@gdf/ng-base/store/page.store';

// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
export type DocPreviewDialogQueryParams = {
  data: any;
}

export interface DocPreviewDialogPageState extends IPageState<any, DocPreviewDialogQueryParams> {
  data: any,
}

@Injectable()
export class DocPreviewDialogPageStore extends PageStore<DocPreviewDialogPageState> {

  constructor() {
    super((defaultState) => ({ ...defaultState, data: {} }));
  }

  protected async initPage(): Promise<any> {
    //
  }

}