// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/qwen3.8-flash-next
import { inject, Injectable } from '@angular/core';
import { Action } from '@app/common/components/workflow/action-buttons.component';
import { AppDialogService } from '@app/common/services/app-dialog.service';
import { ImportFileService } from '@app/common/services/import-file.service';
import { EditPageStore, IEditPageState } from '@app/common/store/edit-page.store';
import { EnumService, EnvInfoService, SKIP_DIRTY_CHECK_STATE } from '@gjax/ng-core';
import { Uri, uriBuilder } from '@gjax/uri';
import { UntilDestroy } from '@ngneat/until-destroy';
import { firstValueFrom } from 'rxjs';
import { ExplainabilityDetailPageComponent } from './explainability-detail-page.component';

export interface ExplainabilityDetailPageState extends IEditPageState<{ code?: string }> {
  readonly: boolean;
  uploading: boolean;
}

interface WorkflowAction extends Action {
  required?: string[];
}

@UntilDestroy()
@Injectable()
export class ExplainabilityDetailPageStore extends EditPageStore<ExplainabilityDetailPageState> {

  override page: ExplainabilityDetailPageComponent;
  public enumService = inject(EnumService);
  private appDialog = inject(AppDialogService);
  private importFile = inject(ImportFileService);
  public envInfo = inject(EnvInfoService);

  constructor() {
    super((s) => ({
      ...s,
      readonly: true,
      uploading: false,
    }));
  }

  override get backRoute() {
    return ['/explainability/', this.get().routeParams.code, 'detail'];
  }

  protected async initPage() {
    await this.loadData();
  }

  private async loadData() {
    const { routeParams: { code } } = this.get();
    if (code) {
      const [form] = await Promise.all([
        firstValueFrom(this.http.get<any>(Uri.resolveSvcCtx(uriBuilder`/poly-context/explain-request/${code}`))),
      ]);
      this.patchState({
        readonly: true,
        form,
        formOrig: structuredClone(form),
      });
    }
  }

  public edit = this.asyncEffect<void>(async () => {
    this.patchState({ readonly: false });
  });

  public override resetEdit = this.asyncEffect<void>(async () => {
    const { formOrig } = this.get();
    this.patchState({ form: structuredClone(formOrig) });
  });

  public override cancelEdit = this.asyncEffect<void>(async () => {
    const { formOrig } = this.get();
    this.patchState({ readonly: true, form: structuredClone(formOrig) });
  });

  public submitEdit = this.asyncEffect<void>(async () => {
    const { form, routeParams: { code } } = this.get();
    const url = Uri.resolveSvcCtx(`/poly-context/explain-request/${code}`);
    await firstValueFrom(this.http.post<any>(url, {
      response: form?.response,
      attachments: form?.attachments,
      _revision: form?._revision,
    }));
    this.toastr.success(this.i18n.translate('msgDataHaveBeenSaved'));
    await this.loadData();
  });

  public async uploadDocuments(files: File[]): Promise<void> {
    this.patchState({ uploading: true });
    try {
      const rows = [];
      for (const file of files) {
        const doc = await firstValueFrom(this.importFile.import(file));
        rows.push({
          fileName: file.name,
          fileSize: file.size,
          dmsId: doc?.dmsId ?? doc?.id ?? null,
          created: { date: new Date().toISOString() },
        });
      }
      const { form, formOrig } = this.get();
      const attachments = [...(form?.attachments ?? []), ...rows];
      this.patchState({
        uploading: false,
        form: { ...form, attachments },
        formOrig: { ...formOrig, attachments },
      });
      this.toastr.success(this.i18n.translate('msgDocumentsUploaded'));
    } catch (e) {
      this.patchState({ uploading: false });
      this.onErrorWithEmpty(e as Error).subscribe();
      throw e;
    }
    this.submitEdit();
  }

  // Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model deepseek-v4.1-flash
  public workflowAction = this.asyncEffect<WorkflowAction>(async (action) => {
    // the BL validates the persisted state, so the complete action is gated on the saved data here first
    if (this.isCompleteAction(action)) {
      const message = this.completePreconditionMessage();
      if (message) {
        this.modal.message(message);
        return;
      }
    }
    if (action.code === 'cancel') {
      const cancelReason = await this.appDialog.textInput('cancelReason', 'reason');
      if (!cancelReason) { return; }
      await this.doAction({ action, payload: { cancelReason } });
      return;
    }
    // same confirmation prompt as the search screen action column
    const confirm = await firstValueFrom(this.modal.question(this.i18n.translate('confirmWfAction', action.label), true));
    if (!confirm) { return; }
    await this.doAction({ action });
  });

  // Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model deepseek-v4.1-flash
  private isCompleteAction(action: WorkflowAction): boolean {
    const required = action.required ?? [];
    if (required.includes('response') || required.includes('attachments')) {
      return true;
    }
    return /complete|finish|approv/i.test(`${action.code ?? ''} ${action.label ?? ''}`);
  }

  // Checks the saved (persisted) state — the same one the BL validates when the action runs.
  private completePreconditionMessage(): string | null {
    const { form, formOrig } = this.get();
    const savedResponse = `${formOrig?.response ?? ''}`.trim();
    const currentResponse = `${form?.response ?? ''}`.trim();
    const hasSavedResponse = Boolean(savedResponse);
    const hasAttachments = (form?.attachments ?? []).length > 0;

    if (currentResponse !== savedResponse) {
      return this.i18n.translate('msgCompleteUnsavedResult');
    }
    if (!hasSavedResponse && !hasAttachments) {
      return this.i18n.translate('msgCompleteRequiresResultAndAttachment');
    }
    if (!hasSavedResponse) {
      return this.i18n.translate('msgCompleteRequiresResult');
    }
    if (!hasAttachments) {
      return this.i18n.translate('msgCompleteRequiresAttachment');
    }
    return null;
  }

  public doAction = this.asyncEffect<{ action: Action, payload?: any }>(async ({ action, payload = {} }) => {
    const { routeParams: { code }, form: { _revision } } = this.get();
    const url = Uri.resolveSvcCtx(`/poly-context/explain-request/${code}/action/${action.code}`);
    const res = await firstValueFrom(this.http.post<any>(url, { _revision, ...payload }, {
      // context: new HttpContext().set(NO_201_REDIRECT, true)
    }));
    this.toastr.success(this.i18n.translate('msgActionSuccess'));
    if (action.redirectCode) {
      this.router.navigate(['/explainability/', action.redirectCode, 'detail']);
    } else if (res.code) {
      this.router.navigate(['/explainability/', res.code, 'detail']);
    } else if (action.code !== 'delete') {
      await this.loadData();
    } else {
      this.router.navigate(['/explainability/search'], { state: SKIP_DIRTY_CHECK_STATE });
    }
  });

  public reloadData = this.asyncEffect<void>(async () => {
    await this.loadData();
  });

}
