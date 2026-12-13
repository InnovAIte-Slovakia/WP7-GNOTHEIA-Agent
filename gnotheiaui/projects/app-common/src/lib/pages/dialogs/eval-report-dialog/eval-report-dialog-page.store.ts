import { Injectable } from '@angular/core';
import { IPageState } from '@gdf/ng-base/store/interfaces';
import { PageStore } from '@gdf/ng-base/store/page.store';

// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
export type EvalReportDialogQueryParams = {
  data: any;
}

export interface EvalReportDialogPageState extends IPageState<any, EvalReportDialogQueryParams> {
  data: any,
}

@Injectable()
export class EvalReportDialogPageStore extends PageStore<EvalReportDialogPageState> {

  constructor() {
    super((defaultState) => ({ ...defaultState, data: {} }));
  }

  protected async initPage(): Promise<any> {
    //
  }

}