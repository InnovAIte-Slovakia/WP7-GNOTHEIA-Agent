// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model deepseek-v4.1-flash
import { ChangeDetectionStrategy, Component, inject, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Action } from '@app/common/components/workflow/action-buttons.component';
import { initFieldsConfig } from '@app/common/util/fields-config';
import { ReduxPage } from '@gdf/ng-base/components/redux-page-base';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { SKIP_DIRTY_CHECK_STATE } from '@gjax/ng-core';
import { Uri } from '@gjax/uri';
import { untilDestroyed } from '@ngneat/until-destroy';
import { distinctUntilChanged, filter, Observable } from 'rxjs';
import { StateBadgeCellComponent } from '../_inc/explainability-columns';
import { getFieldsConfig } from '../_inc/explainability-fields-config';
import { ExplainabilityDetailPageState, ExplainabilityDetailPageStore } from './explainability-detail-page.store';

const MAX_UPLOAD_MB = 25;
const ACCEPTED_EXT = /\.(pdf|docx|json|md|txt)$/i;

export interface StagedFile {
  file: File;
  name: string;
  size: number;
}

interface GridAction extends Action {
  modifier: string;
  required?: string[];
}

@Component({
  selector: 'explainability-detail-page',
  styleUrls: ['./explainability-detail-page.component.scss'],
  templateUrl: './explainability-detail-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    ExplainabilityDetailPageStore,
    { provide: PageStore, useExisting: ExplainabilityDetailPageStore },
  ],
  standalone: false
})
export class ExplainabilityDetailPageComponent extends ReduxPage<ExplainabilityDetailPageState, ExplainabilityDetailPageStore> {
  override initialPageTitle = '';

  public router = inject(Router);

  @ViewChild(NgForm) private form: NgForm;

  public allowed: Record<string, Observable<boolean>>;
  public disabled: Record<string, Observable<boolean>>;
  public visible: Record<string, Observable<boolean>>;
  public hidden: Record<string, Observable<boolean>>;
  public required: Record<string, Observable<boolean>>;
  public data: Record<string, Observable<any>>;

  public stagedFiles: StagedFile[] = [];
  public dragOver = false;
  public copiedRequest = false;

  constructor() {
    super();
    initFieldsConfig(this, getFieldsConfig(this));

    this.store.select(({ routeParams }) => routeParams)
      .pipe(filter((routeParams) => Boolean(routeParams)), distinctUntilChanged(), untilDestroyed(this))
      .subscribe(({ code }) => {
        if (code) {
          this.pageTitle = code;
          this.breadcrumbs = [
            { label: code, url: `/explainability/${code}/detail` },
          ];
        } else {
          this.breadcrumbs = [
            { label: this.i18n.translate('create') },
          ];
        }
      });
  }

  protected edit() {
    this.store.edit();
  }

  protected cancelEdit() {
    this.store.cancelEdit();
  }

  protected cancelCreate() {
    this.router.navigate(['/explainability/search'], { state: SKIP_DIRTY_CHECK_STATE });
  }

  // ── request details ────────────────────────────────────────────────
  public statusModifier(): string {
    return StateBadgeCellComponent.modifierOf(this.state.form?.workflow?.state);
  }

  // Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model deepseek-v4.1-flash
  // Workflow actions next to the status badge — same buttons/behaviour as the search screen action column
  public actions(): GridAction[] {
    return Object.entries(this.state.form?._meta?.actions ?? {})
      .map(([code, action]: any[]) => ({
        code,
        label: action?.name || code,
        modifier: this.actionModifier(code, action?.name),
        required: action?.required,
      }));;
  }

  actionModifier = (code: string, name?: string): string => {
    const key = `${code} ${name || ''}`.toLowerCase();
    if (key.includes('cancel') || key.includes('reject') || key.includes('fail') || key.includes('error')) { return 'cancel'; }
    if (key.includes('complete') || key.includes('finish') || key.includes('approv')) { return 'complete'; }
    if (key.includes('start') || key.includes('begin')) { return 'start'; }
    return '';
  };

  public runAction(action: Action): void {
    this.store.workflowAction(action);
  }

  public polyContextUrl(): any[] | null {
    const form = this.state.form;
    const claimId = form?.version?.claimId?.claimId;
    const version = form?.version?.version;
    return version ? ['/poly-context', claimId, version, 'detail'] : null;
  }

  public requesterName(): string {
    const user = this.state.form?._revision?.created?.user;
    if (user) {
      const full = `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim();
      return full || user.login || '';
    }
    return this.i18n.translate('requester');
  }

  // prototype analyst meta line: "{user} · {time} · {date}", or "{analyst} · Not yet submitted"
  public analystMeta(): string {
    const modifier = this.state.form?._revision?.modified?.user;
    const author = modifier ? (`${modifier.firstName ?? ''} ${modifier.lastName ?? ''}`.trim() || modifier.login) : '';
    const who = author || this.i18n.translate('explanationAnalyst');
    if (this.state.form?.response) {
      return `${who} · ${this.i18n.format(this.state.form?._revision?.modified?.date, 'dateTime')}`;
    }
    return `${who} · ${this.i18n.translate('notYetSubmitted')}`;
  }

  // ── requester ──────────────────────────────────────────────────────

  public copyRequest() {
    navigator.clipboard?.writeText(this.state.form?.request ?? '');
    this.copiedRequest = true;
    setTimeout(() => {
      this.copiedRequest = false;
      this.cd.markForCheck();
    }, 1500);
    this.cd.markForCheck();
  }

  // ── explanation results ────────────────────────────────────────────
  public saveResponse() {
    if (this.form.invalid) {
      this.form.control.markAllAsTouched();
      this.focusFirstInvalidField();
      return;
    }

    this.store.submitEdit();
  }

  // ── attach explainability document ────────────────────────────────
  public attachments(): any[] {
    return this.state.form?.attachments ?? [];
  }

  public fileExt(name: string): string {
    return (name?.split('.').pop() ?? '').toUpperCase();
  }

  public downloadDoc(doc: any) {
    const code = this.state.routeParams.code;
    const url = doc?.dmsId
      ? Uri.resolveSvcCtx(`/poly-context/explain-request/${code}/dms/document/${doc.dmsId}/content/download`)
      : `${doc?.dmsUrl}/download`;
    if (url) {
      window.open(url, '_blank', 'noopener');
    }
  }

  public onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.dragOver = true;
  }

  public onDragLeave(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.dragOver = false;
  }

  public onDrop(event: DragEvent) {
    this.onDragLeave(event);
    this.addFiles(event.dataTransfer?.files);
  }

  public onFilesPicked(event: Event) {
    const input = event.target as HTMLInputElement;
    this.addFiles(input.files);
    input.value = '';
  }

  public removeStaged(index: number) {
    this.stagedFiles = this.stagedFiles.filter((_, i) => i !== index);
  }

  public async uploadStaged() {
    if (!this.stagedFiles.length) {
      return;
    }
    const files = this.stagedFiles.map((staged) => staged.file);
    try {
      await this.store.uploadDocuments(files);
      this.stagedFiles = [];
    } catch {
      // upload error already reported by the store error pipeline — keep staged files for retry
    } finally {
      this.cd.markForCheck();
    }
  }

  private addFiles(files: FileList | undefined | null) {
    if (!files?.length) {
      return;
    }
    for (const file of Array.from(files)) {
      if (!ACCEPTED_EXT.test(file.name) || file.size > MAX_UPLOAD_MB * 1048576) {
        continue;
      }
      this.stagedFiles = [...this.stagedFiles, { file, name: file.name, size: file.size }];
    }
    this.cd.markForCheck();
  }
}
