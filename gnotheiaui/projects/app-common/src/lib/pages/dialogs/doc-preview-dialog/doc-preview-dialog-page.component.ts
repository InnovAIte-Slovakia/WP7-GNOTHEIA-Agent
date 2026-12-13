import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReduxPage } from '@gdf/ng-base/components/redux-page-base';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { Uri } from '@gjax/uri';
import { DocPreviewDialogPageState, DocPreviewDialogPageStore } from './doc-preview-dialog-page.store';

// Document preview dialog — opened from the polycontext version documents table "VIEW" button
// (prototype: claim-detail.html #documentPreviewModal)
// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
@Component({
  selector: 'doc-preview-dialog-page',
  styleUrls: ['./doc-preview-dialog-page.component.scss'],
  templateUrl: './doc-preview-dialog-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    DocPreviewDialogPageStore,
    { provide: PageStore, useExisting: DocPreviewDialogPageStore },
  ],
  standalone: false
})
export class DocPreviewDialogPageComponent extends ReduxPage<DocPreviewDialogPageState, DocPreviewDialogPageStore> {

  public file: any = {};

  constructor() {
    super();
    this.file = this.state.queryParams?.data || {};
    this.pageTitle = this.file?.fileName || this.i18n.translate('polycontextDocuments');
  }

  public download(): void {
    const dmsUrl = this.file?.dmsUrl ? this.file.dmsUrl : `dms/document/${this.file?.dmsId}`;
    if (!dmsUrl) {
      return;
    }
    window.open(Uri.resolveSvcCtx(`/${dmsUrl}/content/download`), '_blank', 'noopener');
  }

  public close() {
    this.modalComponent.close(null);
  }

}