import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReduxPage } from '@gdf/ng-base/components/redux-page-base';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { EvalReportDialogPageState, EvalReportDialogPageStore } from './eval-report-dialog-page.store';

// Evaluation report dialog — opened from the "Evaluation history of polycontext version"
// grid "VIEW" button (prototype: claim-detail.html #documentPreviewModal opened with
// "Evaluation Report (V1 - Eval 1)"); renders the evaluation data — duration and prompt.
// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
@Component({
  selector: 'eval-report-dialog-page',
  styleUrls: ['./eval-report-dialog-page.component.scss'],
  templateUrl: './eval-report-dialog-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    EvalReportDialogPageStore,
    { provide: PageStore, useExisting: EvalReportDialogPageStore },
  ],
  standalone: false
})
export class EvalReportDialogPageComponent extends ReduxPage<EvalReportDialogPageState, EvalReportDialogPageStore> {

  public evalData: any = {};
  public copiedPrompt = false;

  constructor() {
    super();
    this.pageTitle = this.i18n.translate('evaluationReport');
    this.evalData = this.state?.queryParams?.data || {};
  }

  // ── context subheader bar ────────────────────────────────────────
  public get hasCtx(): boolean {
    return Boolean(this.evalData?.version?.version || this.evalData?.execution);
  }

  public get ctxVersion(): string {
    return this.evalData?.version?.version || '';
  }

  public get ctxDate(): string {
    return this.i18n.format(this.evalData?._revision?.created?.date, 'dateTime');
  }

  // ── evaluation data rows ─────────────────────────────────────────
  public get durationText(): string {
    return this.i18n.format(this.evalData?.duration, 'duration');
  }

  public get promptText(): string {
    return this.evalData?.prompt || '';
  }

  // ── actions ──────────────────────────────────────────────────────
  public copyPrompt() {
    if (!this.promptText) {
      return;
    }
    navigator.clipboard?.writeText(this.promptText)?.then(() => {
      this.copiedPrompt = true;
      this.cd.markForCheck();
      setTimeout(() => {
        this.copiedPrompt = false;
        this.cd.markForCheck();
      }, 2000);
    });
  }

  public close() {
    this.modalComponent.close(null);
  }

}