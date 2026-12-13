import { inject, Injectable } from '@angular/core';
import { WndService } from '@gdf/ng-base/services/wnd.service';
import { firstValueFrom } from 'rxjs';

// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
@Injectable({ providedIn: 'root' })
export class AppDialogService {

  private wnd = inject(WndService);

  public textInput(titleCode, labelCode) {
    return firstValueFrom(this.wnd.openModalDialog('/dialog/text-input-dialog', { titleCode, labelCode }, { dialogWidth: 700, dialogHeight: 400, }));
  }

  public explainRequest() {
    return firstValueFrom(this.wnd.openModalDialog('/dialog/explain-request-dialog', {}, {
      dialogWidth: 550,
      dialogHeight: 360,
      dialogOpts: { class: 'modal-explain-request' },
    }));
  }

  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
  public modelEnvInfo(data?: any) {
    return firstValueFrom(this.wnd.openModalDialog('/dialog/model-env-dialog', { data }, {
      dialogWidth: 747,
      dialogHeight: 660,
      dialogOpts: { class: 'modal-model-env' },
    }));
  }

  // Document preview modal — polycontext version documents table "VIEW" button (prototype documentPreviewModal)
  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
  public docPreview(data: any) {
    return firstValueFrom(this.wnd.openModalDialog('/dialog/doc-preview-dialog', { data }, {
      dialogWidth: 1000,
      dialogHeight: 720,
    }));
  }

  // Evaluation report dialog — evaluation history table "VIEW" button (prototype documentPreviewModal with "Evaluation Report")
  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
  public evalReport(data: any) {
    return firstValueFrom(this.wnd.openModalDialog('/dialog/eval-report-dialog', { data }, {
      dialogWidth: 900,
      dialogHeight: 700,
      dialogOpts: { class: 'modal-eval-report' },
    }));
  }

  // Select feedback reasons dialog — HITL comment form (reasons fetched from /poly-context/hitl-reason/)
  // resolves to the selected reason codes, or null when cancelled
  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
  public reasonPicker(selected: string[] = []) {
    return firstValueFrom(this.wnd.openModalDialog<string[]>('/dialog/reason-picker-dialog', { data: { selected } }, {
      dialogWidth: 640,
      dialogHeight: 620,
    }));
  }

}
