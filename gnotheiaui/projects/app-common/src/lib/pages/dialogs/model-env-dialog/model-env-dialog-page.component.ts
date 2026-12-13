import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReduxPage } from '@gdf/ng-base/components/redux-page-base';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { ModelEnvDialogPageState, ModelEnvDialogPageStore } from './model-env-dialog-page.store';

export interface ModelEnvAuditPair {
  k: string;
  v: string;
  full?: boolean;
  mono?: boolean;
  none?: boolean;
}

export interface ModelEnvAuditGroup {
  title: string;
  pairs: ModelEnvAuditPair[];
  hints?: string[];
}

@Component({
  selector: 'model-env-dialog-page',
  styleUrls: ['./model-env-dialog-page.component.scss'],
  templateUrl: './model-env-dialog-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    ModelEnvDialogPageStore,
    { provide: PageStore, useExisting: ModelEnvDialogPageStore },
  ],
  standalone: false
})
export class ModelEnvDialogPageComponent extends ReduxPage<ModelEnvDialogPageState, ModelEnvDialogPageStore> {

  public evalData: any = {};
  public info: any = {};

  public auditOpen = false;
  public copiedJson = false;

  // dialog height captured before the first audit expand, to collapse back to it
  private baseDialogHeight: number;

  public auditGroups: ModelEnvAuditGroup[] = [];

  constructor() {
    super();
    this.pageTitle = this.i18n.translate('modelEnvTitle');
    this.evalData = this.state?.queryParams?.data || {};
    this.info = this.evalData?.info || {};
    this.auditGroups = this.buildAuditGroups();
  }

  // ── context subheader bar ────────────────────────────────────────
  public get hasCtx(): boolean {
    return Boolean(this.evalData?.version || this.evalData?.execution);
  }

  public get ctxVersion(): string {
    return this.evalData?.version?.version || '';
  }

  public get ctxState(): string {
    return this.evalData?.version?.workflow?.state?.name || '';
  }

  public get ctxDate(): string {
    return this.i18n.format(this.evalData?._revision?.created?.date, 'dateTime');
  }

  // ── level 1: core rows ───────────────────────────────────────────
  public get hasInfo(): boolean {
    return Boolean(this.info) && Object.keys(this.info).length > 0;
  }

  public get modelValue(): string {
    return this.info.modelName || this.info.modelKey || '';
  }

  public get deploymentOnPrem(): boolean {
    return String(this.info.provider || '').startsWith('hosted');
  }

  public get deploymentPill(): string {
    if (!this.info.provider) {
      return '';
    }
    return this.deploymentOnPrem ? this.i18n.translate('modelEnvOnPrem') : this.info.provider;
  }

  public get repeatable(): boolean {
    return !this.info.temperature;
  }

  public get inputOver(): boolean {
    return Number(this.info.promptTokens) > Number(this.info.maxInputTokens);
  }

  public get outputCut(): boolean {
    return Boolean(this.info.finishReason) && this.info.finishReason !== 'STOP';
  }

  public get runFailed(): boolean {
    return Boolean(this.info.evalStatus) && this.info.evalStatus !== 'success';
  }

  public get retries(): number {
    return this.evalData?.reworkCount || 0;
  }

  public fmtInt = (value: any): string => {
    const num = Number(value);
    if (value == null || value === '' || isNaN(num)) {
      return '';
    }
    return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  };

  // ── actions ──────────────────────────────────────────────────────
  public copyJson() {
    const payload = JSON.stringify(this.info, null, 2);
    navigator.clipboard?.writeText(payload)?.then(() => {
      this.copiedJson = true;
      this.cd.markForCheck();
      setTimeout(() => {
        this.copiedJson = false;
        this.cd.markForCheck();
      }, 2000);
    });
  }

  public close() {
    this.modalComponent.close(null);
  }

  // Show more / Show less — expand the dialog to maximum (viewport) height while the
  // audit detail is open, collapse back to the opened height when closed
  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/qwen3.8-flash-next
  public toggleAudit() {
    this.auditOpen = !this.auditOpen;
    const modal = this.modalComponent;
    if (!modal) {
      return;
    }
    if (this.baseDialogHeight == null) {
      this.baseDialogHeight = modal.height;
    }
    const height = this.auditOpen ? window.innerHeight : this.baseDialogHeight;
    modal.resize(null, height);
    modal.dragPosition = { ...modal.dragPosition, y: Math.max(0, Math.round((window.innerHeight - height) / 2)) };
    modal.cd.markForCheck();
  }

  // ── level 2: detailed audit groups ───────────────────────────────
  private buildAuditGroups(): ModelEnvAuditGroup[] {
    const t = (key: string, ...args) => this.i18n.translate(key, ...args);
    const info = this.info || {};
    const pair = (k: string, v: any, opts: Partial<ModelEnvAuditPair> = {}): ModelEnvAuditPair => ({
      k,
      v: v == null ? '' : String(v),
      ...opts,
    });
    const pairsOf = (pairs: ModelEnvAuditPair[]) => pairs.filter(({ v }) => v !== '');
    const yesNo = (v: boolean) => (v ? t('yes') : t('no'));
    const cap = (v: boolean) => (v ? t('modelEnvSupported') : t('modelEnvNotSupported'));
    const tgl = (v: boolean) => (v ? t('modelEnvEnabled') : t('modelEnvDisabled'));

    const identity: ModelEnvAuditPair[] = [
      pair('modelEnvPairModelName', info.modelName),
      pair('modelEnvPairModelString', info.modelString, { full: true, mono: true }),
      pair('modelEnvPairModelId', info.modelId, { full: true, mono: true }),
    ];

    const deployment: ModelEnvAuditPair[] = [
      pair('modelEnvPairProvider', info.provider),
      pair('modelEnvPairApiBase', info.apiBase, { full: true, mono: true }),
      pair('modelEnvPairBlocked', yesNo(Boolean(info.blocked))),
    ];

    const runtime: ModelEnvAuditPair[] = [
      pair('modelEnvPairDtype', info.dtype),
      pair('modelEnvPairQuantMethod', info.quantization),
      pair('modelEnvPairKvCacheDtype', info.kvCacheDtype),
      pair('modelEnvPairTensorParallel', info.tensorParallelSize),
      pair('modelEnvPairGpuMem', info.gpuMemoryUtilization),
      pair('modelEnvPairMaxModelLen', this.fmtInt(info.maxModelLen)),
      pair('modelEnvPairMaxSeqs', info.maxNumSeqs),
      pair('modelEnvPairMaxBatchedTokens', this.fmtInt(info.maxNumBatchedTokens)),
      pair('modelEnvPairPrefixCaching', info.prefixCaching == null ? null : tgl(Boolean(info.prefixCaching))),
      pair('modelEnvPairChunkedPrefill', info.chunkedPrefill == null ? null : tgl(Boolean(info.chunkedPrefill))),
    ];

    const requestParams: ModelEnvAuditPair[] = [
      pair('temperature', info.temperature),
      pair('modelEnvPairTopP', info.topP != null ? info.topP : t('modelEnvNotSent')),
      pair('modelEnvPairMaxTokens', this.fmtInt(info.maxTokens)),
      pair('modelEnvPairSeed', info.seed != null ? info.seed : t('modelEnvNotSent')),
      pair('modelEnvPairStopSequences', info.stop != null ? info.stop : t('modelEnvNotSent')),
      pair('modelEnvPairTimeout', info.timeoutSeconds == null ? null : `${info.timeoutSeconds} s`),
    ];
    const requestHints: string[] = [];
    if (info.backendTemperature != null) {
      requestHints.push(t('modelEnvHintBackendTemp', info.backendTemperature));
    }
    if (info.maxTokens && info.maxOutputTokens && Number(info.maxTokens) > Number(info.maxOutputTokens)) {
      requestHints.push(t('modelEnvHintMaxTokens', this.fmtInt(info.maxOutputTokens)));
    }

    const limits: ModelEnvAuditPair[] = [
      pair('modelEnvPairMaxInputTokens', this.fmtInt(info.maxInputTokens)),
      pair('modelEnvPairMaxOutputTokens', this.fmtInt(info.maxOutputTokens)),
      pair('modelEnvPairVision', info.supportsVision == null ? null : cap(Boolean(info.supportsVision))),
      pair('modelEnvPairReasoning', info.supportsReasoning == null ? null : cap(Boolean(info.supportsReasoning))),
      pair('modelEnvPairFunctionCalling', info.supportsFunctionCalling == null ? null : cap(Boolean(info.supportsFunctionCalling))),
      pair('modelEnvPairToolChoice', info.supportsToolChoice == null ? null : cap(Boolean(info.supportsToolChoice))),
    ];
    const limitHints: string[] = info.supportsVision ? [t('modelEnvHintVision')] : [];

    const validationDiff = this.evalData?.validationDifferences;
    const run: ModelEnvAuditPair[] = [
      pair('modelEnvPairPromptTokens', this.fmtInt(info.promptTokens)),
      pair('modelEnvPairCompletionTokens', this.fmtInt(info.completionTokens)),
      pair('modelEnvPairTotalTokens', this.fmtInt(info.totalTokens)),
      pair('modelEnvPairDuration', this.i18n.format(this.evalData?.duration, 'duration')),
      pair('modelEnvPairRetries', this.evalData?.reworkCount == null ? null : this.retries),
      pair('modelEnvPairEvalStatus', info.evalStatus),
      pair('modelEnvPairValidationDiff', validationDiff ? validationDiff : t('modelEnvNoValidationDiff'),
        { full: true, none: !validationDiff }),
      pair('traceId', info.traceId, { full: true, mono: true }),
      pair('modelEnvPairSnapshotTaken', this.i18n.format(info.capturedAt, 'dateTime')),
      pair('modelEnvPairModelSynced', this.i18n.format(info.modelInfoSyncedAt, 'dateTime')),
    ];

    const groups: Array<{ title: string; pairs: ModelEnvAuditPair[]; hints?: string[] }> = [
      { title: 'modelEnvGrpIdentity', pairs: identity },
      { title: 'deployment', pairs: deployment },
      { title: 'modelEnvGrpRuntime', pairs: runtime },
      { title: 'modelEnvGrpRequestParams', pairs: requestParams, hints: requestHints },
      { title: 'modelEnvGrpLimits', pairs: limits, hints: limitHints },
      { title: 'modelEnvRun', pairs: run },
    ];

    return groups
      .map(({ title, pairs, hints }) => ({
        title,
        pairs: pairsOf(pairs),
        hints: (hints || []).filter(Boolean),
      }))
      .filter(({ pairs }) => pairs.length > 0);
  }

}
