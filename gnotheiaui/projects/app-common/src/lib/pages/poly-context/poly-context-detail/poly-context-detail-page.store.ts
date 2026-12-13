// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { HttpContext } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Action } from '@app/common/components/workflow/action-buttons.component';
import { AppDialogService } from '@app/common/services/app-dialog.service';
import { EditPageStore, IEditPageState } from '@app/common/store/edit-page.store';
import { RestState } from '@gdf/ng-base/store/interfaces';
import { RestStore } from '@gdf/ng-base/store/rest.store';
import { EnumService, EnvInfoService, NO_201_REDIRECT, SKIP_DIRTY_CHECK_STATE } from '@gjax/ng-core';
import { Uri, uriBuilder } from '@gjax/uri';
import { UntilDestroy } from '@ngneat/until-destroy';
import { firstValueFrom } from 'rxjs';
import { groupReasonsByGroup, HitlReasonGroup, HitlReasonItem } from '../../dialogs/reason-picker-dialog/reason-picker-dialog-page.store';
import { PolyContextDetailPageComponent } from './poly-context-detail-page.component';

export interface PolyContextDetailPageState extends IEditPageState<{ claimId: string, version?: string }> {
  readonly: boolean;
  evalData: any;
  hitlReasonGroups: HitlReasonGroup[];
  hitlComments: any[],
  explainRequestCode: string,
  explainRequestCount: number,
}

@UntilDestroy()
@Injectable()
export class PolyContextDetailPageStore extends EditPageStore<PolyContextDetailPageState> {

  private appDialog = inject(AppDialogService);
  override page: PolyContextDetailPageComponent;
  public enumService = inject(EnumService);
  public envInfo = inject(EnvInfoService);
  public gridEvalHistory: RestStore<unknown, RestState<unknown>, PolyContextDetailPageState>;
  public gridVersionHistory: RestStore<unknown, RestState<unknown>, PolyContextDetailPageState>;

  constructor() {
    super((s) => ({
      ...s,
      readonly: true,
      evalData: null,
      hitlReasonGroups: [],
      hitlComments: [],
      explainRequestCode: '',
      explainRequestCount: 0,
    }));
  }

  override get backRoute() {
    const { routeParams: { claimId, version } } = this.get();
    if (version) {
      return [`/poly-context/${claimId}/${version}/detail`];
    }
    return [`/poly-context/${claimId}/detail`];
  }

  protected async initPage() {
    await this.loadData();
  }

  private async loadData() {
    let { routeParams: { claimId, version } } = this.get();
    if (claimId && !version) {
      ({ version } = await firstValueFrom(this.http.get<any>(Uri.resolveSvcCtx(uriBuilder`/poly-context/version/?eq(claimId,${claimId})&sort(-order)&first()&select(version)`))));
    }
    if (version) {
      let [form, evalData, hitlReasons, evals, explainRequestCount] = await Promise.all([
        firstValueFrom(this.http.get<any>(Uri.resolveSvcCtx(uriBuilder`/poly-context/version/${version}`))),
        firstValueFrom(this.http.get<any>(Uri.resolveSvcCtx(uriBuilder`/poly-context/eval/?eq(version,${version})&sort(-_revision.modified.date)&first()`))),
        firstValueFrom(this.http.get<HitlReasonItem[]>(Uri.resolveSvcCtx('/poly-context/hitl-reason/'))),
        firstValueFrom(this.http.get<any>(Uri.resolveSvcCtx(uriBuilder`/poly-context/eval/?eq(version,${version})&exists(hitlNote)&sort(-hitlNote.date)`))), // select(hitlNote)
        this.loadExplainRequestCount(claimId),
      ]);
      form = this.processData(form);
      if (!this.gridEvalHistory) {
        this.gridEvalHistory = this.createRestStore('gridEvalHistory',
          { url: uriBuilder`/poly-context/eval/` },
          { query: `eq(version,${version})`, sort: 'sort(-_revision.modified.date)' },
        );
        this.gridEvalHistory.initLoad();
        this.gridVersionHistory = this.createRestStore('gridVersionHistory',
          { url: uriBuilder`/poly-context/version-all/` },
          { query: `eq(claimId,${form.claimId.claimId})`, sort: 'sort(-order)' },
        );
        this.gridVersionHistory.initLoad();
      } else {
        this.gridEvalHistory.reload();
        this.gridVersionHistory.reload();
      }
      const hitlComments = this.mapHitlComments(evals);
      this.patchState({
        readonly: true,
        isCreate: false,
        form,
        formOrig: form,
        evalData,
        hitlReasonGroups: groupReasonsByGroup(hitlReasons),
        hitlComments,
        explainRequestCount,
      });
    } else {
      let [form] = await Promise.all([
        this.getDefault(),
      ]);
      form = this.processData(form);
      this.patchState({
        readonly: false,
        isCreate: true,
        form,
        formOrig: {},
        evalData: null,
      });
    }
  }

  private processData(data) {
    data ??= {};
    data.files = data.files?.filter((f) => f.original);
    return data;
  }

  // Number of explain requests of the displayed polycontext version — drives the
  // "Explainability: N requests" chip in the page header (prototype .explain-mini-status).
  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4.1-flash
  private async loadExplainRequestCount(claimId: string): Promise<number> {
    if (!claimId) { return 0; }
    try {
      const count = await firstValueFrom(this.http.get<number>(
        Uri.resolveSvcCtx(uriBuilder`/poly-context/explain-request/?eq(claimId,${claimId})&count()`),
      ));
      return Number(count) || 0;
    } catch {
      return 0;
    }
  }

  // Maps raw eval rows (eval.hitlNote) to the prototype comment view model (see hitlComments in http/response/poly-context.json):
  // { date: "30. 8. 2026", time: "12:23", author, versionLabel: eval.execution, reasons: string[], text } — newest comment first
  private mapHitlComments(evals: any[]): any[] {
    evals ??= [];
    const comments = evals.filter((row) => row.hitlNote).map((row) => {
      const note = row.hitlNote;
      const user = note.user ?? {};
      return {
        date: note.date || '',
        dateLabel: this.i18n.format(note.date, 'date'),
        time: this.i18n.format(note.date, 'time'),
        author: `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() || user.login || user.code || '',
        versionLabel: String(row.execution ?? ''),
        reasons: (note.hitlReasons ?? []).map((r: any) => r?.code ?? r),
        text: note.text,
      };
    });
    comments.sort((a, b) => b.date.localeCompare(a.date));
    return comments;
  }

  private async getDefault() {
    return {
    };
  }

  public override updateForm = this.formUpdater('form');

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

  public submitEdit = this.asyncEffect<void>(async () => {
    const { form, } = this.get();
    const data = structuredClone(form);
    const url = Uri.resolveSvcCtx(`/poly-context/version/${form.version}`);
    await firstValueFrom(this.http.post<any>(url, data));
    this.toastr.success(this.i18n.translate('msgDataHaveBeenSaved'));
    this.reloadData();
  });

  public workflowAction = this.asyncEffect<Action>(async (action) => {
    const payload = {};
    await this.doAction({ action, payload });
  });

  public doAction = this.asyncEffect<{ action: Action, payload?: any }>(async ({ action, payload = {} }) => {
    const { form: { version, _revision } } = this.get();
    const url = Uri.resolveSvcCtx(`/poly-context/version/${version}/action/${action.code}`);
    await firstValueFrom(this.http.post<any>(url, { _revision, ...payload }, {
      context: new HttpContext().set(NO_201_REDIRECT, true)
    }));
    this.toastr.success(this.i18n.translate('msgActionSuccess'));
    if (action.redirectCode) {
      this.router.navigate([`/poly-context/${action.redirectCode}/detail`]);
    } else if (action.code !== 'delete') {
      await this.loadData();
    } else {
      this.router.navigate(['/'], { state: SKIP_DIRTY_CHECK_STATE });
    }
  });

  public reloadData = this.asyncEffect<void>(async () => {
    await this.loadData();
  });


  public explainRequest = this.asyncEffect<void>(async () => {
    const { evalData, form: { claimId }, } = this.get();
    const request = await this.appDialog.explainRequest();
    const execution = evalData?.execution;
    if (!request || !execution) {
      return;
    }
    const url = Uri.resolveSvcCtx('/poly-context/explain-request/');
    const res = await firstValueFrom(this.http.post<any>(url, { execution, request }, {
    }));
    // Refresh the header explain-request count and show the prototype explain-request toast with the created request code
    // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4.1-flash
    const explainRequestCount = await this.loadExplainRequestCount(claimId?.claimId);
    this.patchState({ explainRequestCode: res?.code ?? '', explainRequestCount });
  });

  public download = this.asyncEffect<void>(async () => {
    const { evalData } = this.get();
    const execution = evalData?.execution;
    if (!execution) { return; }
    const url = Uri.resolveSvcCtx(`/poly-context/export/${execution}/pdf`);
    window.open(url, '_blank', 'noopener');
  });

  public evaluate = this.asyncEffect<void>(async () => {
    this.workflowAction({ code: 'evaluate' });
  });

  public setHitlNote = this.asyncEffect<any>(async (payload) => {
    this.doAction({ action: { code: 'setHitlNote' }, payload });
  });

}

