import { ChangeDetectionStrategy, Component, HostListener, inject, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { HitlReasonGroup } from '@app/common/pages/dialogs/reason-picker-dialog/reason-picker-dialog-page.store';
import { AppDialogService } from '@app/common/services/app-dialog.service';
import { initFieldsConfig } from '@app/common/util/fields-config';
import { ReduxPage } from '@gdf/ng-base/components/redux-page-base';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { untilDestroyed } from '@ngneat/until-destroy';
import { distinctUntilChanged, filter, Observable } from 'rxjs';
import { columnsEvalHistory, columnsFiles, columnsVersionHistory, WorkflowStateBadgeCellComponent } from '../_inc/poly-context-columns';
import { getFieldsConfig } from '../_inc/poly-context-fields-config';
import { PolyContextDetailPageState, PolyContextDetailPageStore } from './poly-context-detail-page.store';

const MAX_SELECTED_REASONS = 3;
const MIN_OTHER_COMMENT_CHARS = 1;

@Component({
  selector: 'poly-context-detail-page',
  styleUrls: ['./poly-context-detail-page.component.scss'],
  templateUrl: './poly-context-detail-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    PolyContextDetailPageStore,
    { provide: PageStore, useExisting: PolyContextDetailPageStore },
  ],
  standalone: false
})
export class PolyContextDetailPageComponent extends ReduxPage<PolyContextDetailPageState, PolyContextDetailPageStore> {
  override initialPageTitle = '';

  public router = inject(Router);
  private appDialog = inject(AppDialogService);

  @ViewChild(NgForm) private form: NgForm;

  public allowed: Record<string, Observable<boolean>>;
  public disabled: Record<string, Observable<boolean>>;
  public visible: Record<string, Observable<boolean>>;
  public hidden: Record<string, Observable<boolean>>;
  public required: Record<string, Observable<boolean>>;
  public data: Record<string, Observable<any>>;

  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
  protected columnsFiles = columnsFiles(this.i18n, this.formatters, this);
  protected columnsEvalHistory = columnsEvalHistory(this.i18n, this.formatters, this);
  protected columnsVersionHistory = columnsVersionHistory(this.i18n, this.formatters, this);

  // documents table rows are two-lines tall (file name + meta line with type tag) — prototype design
  protected docsGridOptions = { rowHeight: 68 };

  // card collapse state (prototype: docs/rules/HITL expanded, both histories collapsed)
  public docsTableOpen = false;
  public rulesEvalOpen = false;
  public hitlOpen = false;
  public evalHistoryOpen = false;
  public versionHistoryOpen = false;

  // show-more toggles
  public missingInfoExpanded = false;
  public missingRecsExpanded = false;

  // header explain toast
  public explainRequested = false;
  public explainRequestCode = '';
  private explainToastTimer: ReturnType<typeof setTimeout>;
  public copiedTrace = false;

  // HITL comment form state
  public reasonFilter = '';
  public reasonFilterOpen = false;
  public selectedReasons: string[] = [];
  public commentText = '';

  constructor() {
    super();
    initFieldsConfig(this, getFieldsConfig(this));

    this.store.select(({ form }) => form)
      .pipe(filter((form) => Boolean(form)), distinctUntilChanged(), untilDestroyed(this))
      .subscribe((form: any) => {
        const claimId = form?.claimId?.claimId;
        if (claimId) {
          this.pageTitle = `${this.i18n.translate('claimId')}: ${claimId}`;
        }
      });

    // Explain-request toast — shown after a successful submit, auto-hides after 5s (prototype behavior)
    // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4.1-flash
    this.store.select(({ explainRequestCode }) => explainRequestCode)
      .pipe(filter((code) => Boolean(code)), distinctUntilChanged(), untilDestroyed(this))
      .subscribe((code) => {
        this.explainRequestCode = code;
        this.showExplainToast();
      });
  }

  protected edit() {
    this.store.edit();
  }

  protected cancelEdit() {
    this.store.cancelEdit();
  }

  protected resetEdit() {
    this.store.resetEdit();
  }

  public async submitEdit() {
    if (this.form.invalid) {
      this.form.control.markAllAsTouched();
      this.focusFirstInvalidField();
      return;
    }

    this.store.submitEdit();
  }

  // ── header actions ────────────────────────────────────────────────
  public requestExplain() {
    this.store.explainRequest();
  }

  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4.1-flash
  private showExplainToast() {
    clearTimeout(this.explainToastTimer);
    this.explainRequested = true;
    this.explainToastTimer = setTimeout(() => {
      this.explainRequested = false;
      this.cd.markForCheck();
    }, 5000);
    this.cd.markForCheck();
  }

  public dismissExplainToast() {
    clearTimeout(this.explainToastTimer);
    this.explainRequested = false;
    this.cd.markForCheck();
  }

  public download() {
    this.store.download();
  }

  public evaluate() {
    this.store.evaluate();
  }

  // ── evaluation context ────────────────────────────────────────────
  // Workflow state pill in the Evaluation context header (prototype .status-badge.evaluated).
  // Reuses the poly-context list status palette so both screens stay in sync.
  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4.1-flash
  public evalStateName(): string {
    return this.state.form?.workflow?.state?.name ?? '';
  }

  public evalStateBadgeClass(): string {
    return `pc-status-badge-${WorkflowStateBadgeCellComponent.modifierOf(this.state.form?.workflow?.state)}`;
  }

  // model environment dialog — extracted to dialogs/model-env-dialog
  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
  public openModelEnv() {
    this.appDialog.modelEnvInfo(this.state.evalData);
  }

  public copyText(text: string, target: 'trace' | 'comment' = 'trace') {
    navigator.clipboard?.writeText(text);
    if (target === 'trace') {
      this.copiedTrace = true;
      setTimeout(() => {
        this.copiedTrace = false;
        this.cd.markForCheck();
      }, 1500);
    }
    this.cd.markForCheck();
  }

  public copyCommentText(text: string) {
    this.commentText = text;
    this.cd.markForCheck();
  }

  public scrollToRulesEvaluation() {
    document.getElementById('rulesEvaluationSection')?.scrollIntoView({ behavior: 'smooth' });
  }

  // rules-evaluation passed/total badge tint by real ratio: all passed → green (default),
  // some passed → orange, none passed → red.
  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/qwen3.8-flash-next
  public rulesBadgeClass(): string {
    const total = this.state.evalData?.summary?.totalRules ?? 0;
    const passed = this.state.evalData?.summary?.passedRules ?? 0;
    if (total <= 0 || passed >= total) {
      return '';
    }
    return passed > 0 ? 'pc-status-badge-partial' : 'pc-status-badge-none';
  }

  // ── polycontext version history ───────────────────────────────────
  public historyRows(): any[] {
    const history = this.state.form?.history ?? [];
    return history;
  }

  // ── HITL feedback ─────────────────────────────────────────────────
  // Unified reason filter dropdown (prototype chat-filter-bar) — reasons grouped by hitlReasonGroup.name
  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/qwen3.8-flash-next
  public hitlReasonGroups(): HitlReasonGroup[] {
    return this.state.hitlReasonGroups ?? [];
  }

  public toggleReasonFilter() {
    this.reasonFilterOpen = !this.reasonFilterOpen;
    this.cd.markForCheck();
  }

  @HostListener('document:click')
  public closeReasonFilter() {
    if (this.reasonFilterOpen) {
      this.reasonFilterOpen = false;
      this.cd.markForCheck();
    }
  }

  public setReasonFilter(code: string) {
    this.reasonFilter = code;
    this.reasonFilterOpen = false;
  }

  public filteredComments(): any[] {
    const comments = this.state.hitlComments ?? [];
    if (!this.reasonFilter) {
      return comments;
    }
    return comments.filter((comment: any) => (comment.reasons ?? []).includes(this.reasonFilter));
  }

  public showCommentDate(index: number): boolean {
    const comments = this.filteredComments();
    return index === 0 || comments[index - 1]?.dateLabel !== comments[index]?.dateLabel;
  }

  public reasonCategory(code: string): string {
    if (code.startsWith('DOC_')) {
      return 'doc';
    }
    if (code.startsWith('RULE_')) {
      return 'rule';
    }
    if (code === 'META_MISMATCH' || code === 'POLICY_CONTEXT_WRONG' || code === 'CONTEXT_OUTSIDE_DATA') {
      return 'data';
    }
    if (code.startsWith('REC_') || code.startsWith('REASONING_')) {
      return 'output';
    }
    return 'other';
  }

  // reason picker dialog — moved to dialogs/reason-picker-dialog (AppDialogService.reasonPicker)
  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
  public async openReasonPicker() {
    const selected = await this.appDialog.reasonPicker(this.selectedReasons);
    if (selected) {
      this.selectedReasons = [...selected];
      this.cd.markForCheck();
    }
  }

  public removeReason(code: string) {
    this.selectedReasons = this.selectedReasons.filter((reason) => reason !== code);
  }

  public onCommentInput(event: Event) {
    this.commentText = (event.target as HTMLTextAreaElement).value;
  }

  public commentCharCount(): number {
    return this.commentText.trim().length;
  }

  public hasOtherReason(): boolean {
    return this.selectedReasons.includes('OTHER');
  }

  // prototype: warning shown whenever OTHER is selected, send requires >= 20 trimmed chars
  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/qwen3.8-flash-next
  public showMinCharWarning(): boolean {
    return this.hasOtherReason();
  }

  public canSendComment(): boolean {
    const text = this.commentText.trim();
    if (this.selectedReasons.length < 1 || this.selectedReasons.length > MAX_SELECTED_REASONS) {
      return false;
    }
    if (!text) {
      return false;
    }
    if (this.hasOtherReason() && text.length < MIN_OTHER_COMMENT_CHARS) {
      return false;
    }
    return true;
  }

  public sendHitlComment() {
    if (!this.canSendComment()) {
      return;
    }
    const payload = structuredClone({ hitlNote: { hitlReasons: this.selectedReasons, text: this.commentText.trim() } });
    this.store.setHitlNote(payload);
    this.commentText = '';
    this.selectedReasons = [];
    this.cd.markForCheck();
  }

}
