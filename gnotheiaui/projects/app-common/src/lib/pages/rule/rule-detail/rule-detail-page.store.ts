import { inject, Injectable } from '@angular/core';
import { Action } from '@app/common/components/workflow/action-buttons.component';
import { AppDialogService } from '@app/common/services/app-dialog.service';
import { EditPageStore, IEditPageState } from '@app/common/store/edit-page.store';
import { buildDiff } from '@gdf/ng-base/util/build-diff';
import { EnumService, SKIP_DIRTY_CHECK_STATE } from '@gjax/ng-core';
import { Uri, uriBuilder } from '@gjax/uri';
import { UntilDestroy } from '@ngneat/until-destroy';
import { firstValueFrom } from 'rxjs';
import { RuleDetailPageComponent } from './rule-detail-page.component';

export interface RuleDetailPageState extends IEditPageState<{ code?: string }> {
  readonly: boolean;
}

@UntilDestroy()
@Injectable()
export class RuleDetailPageStore extends EditPageStore<RuleDetailPageState> {

  override page: RuleDetailPageComponent;
  public enumService = inject(EnumService);
  private appDialog = inject(AppDialogService);

  constructor() {
    super((s) => ({
      ...s,
      readonly: true,
    }));
  }

  override get backRoute() {
    return ['/rule/', this.get().routeParams.code, 'detail'];
  }

  protected async initPage() {
    await this.loadData();
  }

  private async loadData() {
    const { routeParams: { code } } = this.get();
    if (code) {
      const [form] = await Promise.all([
        firstValueFrom(this.http.get<any>(Uri.resolveSvcCtx(uriBuilder`/rule/sbvr-rule/${code}`))),
      ]);
      this.patchState({
        readonly: true,
        isCreate: false,
        form,
        formOrig: form,
      });
    } else {
      const [form] = await Promise.all([
        this.getDefault(),
      ]);
      this.patchState({
        readonly: false,
        isCreate: true,
        form,
        formOrig: {},
      });
    }
  }

  private async getDefault() {
    return {
    };
  }

  public override updateForm = this.formUpdater('form', null, (state, { newValues, changedPaths }) => {
    state;
    return state;
  });

  public edit = this.asyncEffect<void>(async () => {
    this.patchState({ readonly: false });
  });

  public override resetEdit = this.asyncEffect<void>(async () => {
    const { formOrig } = this.get();
    this.patchState({ form: formOrig });
  });

  public override cancelEdit = this.asyncEffect<void>(async () => {
    const { formOrig } = this.get();
    this.patchState({ readonly: true, form: formOrig });
  });

  public validateRule = this.asyncEffect<void>(async () => {
    //
  });

  public submitEdit = this.asyncEffect<void>(async () => {
    const { isCreate, form, formOrig, routeParams: { code } } = this.get();
    const data = structuredClone({
      ...buildDiff(formOrig, form),
    });
    if (!isCreate) {
      Object.assign(data, {
        _revision: formOrig?._revision,
      });
    }
    const url = Uri.resolveSvcCtx(`/rule/sbvr-rule/${isCreate ? '' : code}`);
    const res = await firstValueFrom(this.http.post<any>(url, data));
    this.toastr.success(this.i18n.translate('msgDataHaveBeenSaved'));

    if (isCreate) {
      this.router.navigate(['/rule', res.code, 'detail'], { state: SKIP_DIRTY_CHECK_STATE });
    } else {
      this.reloadData();
    }
  });

  public workflowAction = this.asyncEffect<Action>(async (action) => {
    if (action.code === 'deactivate') {
      const deactivateReason = await this.appDialog.textInput('deactivateReason', 'reason');
      if (!deactivateReason) { return; }
      await this.doAction({ action, payload: { deactivateReason } });
      return;
    }
    await this.doAction({ action });
  });

  public doAction = this.asyncEffect<{ action: Action, payload?: any }>(async ({ action, payload = {} }) => {
    const { routeParams: { code }, form: { _revision } } = this.get();
    const url = Uri.resolveSvcCtx(`/rule/sbvr-rule/${code}/action/${action.code}`);
    const res = await firstValueFrom(this.http.post<any>(url, { _revision, ...payload }, {
      // context: new HttpContext().set(NO_201_REDIRECT, true)
    }));
    this.toastr.success(this.i18n.translate('msgActionSuccess'));
    if (action.redirectCode) {
      this.router.navigate(['/rule/', action.redirectCode, 'detail']);
    } else if (res.code) {
      this.router.navigate(['/rule/', res.code, 'detail']);
    } else if (action.code !== 'delete') {
      await this.loadData();
    } else {
      this.router.navigate(['/rule/search'], { state: SKIP_DIRTY_CHECK_STATE });
    }
  });

  public reloadData = this.asyncEffect<void>(async () => {
    await this.loadData();
  });

}

