import { inject, Injectable } from '@angular/core';
import { formEditorStateFactory } from '@gdf/ng-base/components/grid/form-editor.component';
import { FormEditorState, IPageState, RestState } from '@gdf/ng-base/store/interfaces';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { rql } from '@gdf/ng-base/util/rql';
import { EnumService } from '@gjax/ng-core';
import { Observable, of } from 'rxjs';

interface IForm { search?: string; }

export interface EnumRiskGroupPageState extends IPageState {
  form?: IForm;
  grid?: RestState;
  selectedItem?: any;
  gridEditor: FormEditorState;
}

@Injectable()
export class EnumRiskGroupPageStore extends PageStore<EnumRiskGroupPageState> {

  // Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
  public enumService = inject(EnumService);

  public grid = this.createRestEditStore('grid', {
    url: '/insurance/risk-group/',
    idProp: 'code',
    editorStatePath: 'gridEditor',
    onCreated: () => this.enumService.clearCache('insuranceRiskGroup'),
    onUpdated: () => this.enumService.clearCache('insuranceRiskGroup')
  }, { query: this.buildQuery({}), sort: 'sort(+code)' });

  public updateGridEditor = this.editorUpdater('gridEditor');

  constructor() {
    super((defaultState) => ({ ...defaultState, form: {}, gridEditor: formEditorStateFactory() }));
  }

  protected initPage(): Observable<any> {
    this.grid.initLoad();
    return of(null);
  }

  private buildQuery({ search }: Partial<IForm>): string {
    return [
      search ? rql`or(contains(code,${search}),contains(name,${search}))` : null
    ].filter(Boolean).join('&');
  }

  public updateForm = this.formUpdater('form');

  public setFilter = this.asyncEffect<Partial<IForm>>(async (filterData) => {
    const { grid: { query } } = this.get();
    const newQuery = this.buildQuery(filterData);
    if (query == newQuery) { return; }
    this.grid.queryChange(newQuery);
  });

}
