import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, DestroyRef, inject, Input, SecurityContext, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { AppConfig } from '@gjax/ng-core';
import { Uri } from '@gjax/uri';

// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
const DMS_URL_PATTERN = /^(?:[A-Za-z0-9][A-Za-z0-9._-]*\/)*dms\/document\/[A-Za-z0-9][A-Za-z0-9._-]*$/;

@Component({
  selector: 'doc-preview',
  styleUrls: ['./doc-preview.component.scss'],
  templateUrl: './doc-preview.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})

export class DocPreviewComponent {

  // @Input({ required: true }) data: any;
  private sanitizer = inject(DomSanitizer);
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private destroyRef = inject(DestroyRef);
  private appConfig = inject(AppConfig, { optional: true });
  private _data: any;
  private requestSeq = 0;
  protected sanitizedUrl: SafeResourceUrl;
  protected templateType: string = 'noPreview';

  @Input({ required: true }) set data(data: any) {
    this._data = data;
    this.sanitizedUrl = undefined;
    this.templateType = 'noPreview';
    const seq = ++this.requestSeq;
    const dmsUrl = data?.dmsUrl;
    if (typeof dmsUrl !== 'string' || !DMS_URL_PATTERN.test(dmsUrl)) {
      return;
    }
    const url = this.resolveDocumentUrl(dmsUrl);
    if (!url) {
      return;
    }
    const contentType: string = data.contentType ?? '';
    if (contentType.startsWith('image/')) {
      this.show('img', url);
    } else if (contentType.startsWith('application/pdf')) {
      this.showPdf(url, seq);
    } else if (contentType.startsWith('text/') || contentType === 'text' || contentType === 'html') {
      this.show('iframe', url);
    }
  }

  get data() {
    return this._data;
  }

  private resolveDocumentUrl(dmsUrl: string): string | undefined {
    const prefix = this.appConfig?.get().svcCtxPrefix;
    const path = '/' + dmsUrl.split('/').map((segment) => encodeURIComponent(segment)).join('/') + '/content';
    try {
      const url = Uri.resolveSvcCtx(path);
      if (url.startsWith(`${prefix ?? ''}/`) && this.sanitizer.sanitize(SecurityContext.URL, url) === url) {
        return url;
      }
    } catch {
      // resolveSvcCtx throws when the service context prefix is not configured
    }
    return undefined;
  }

  private show(templateType: string, url: string): void {
    this.sanitizedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
    this.templateType = templateType;
    this.cdr.markForCheck();
  }

  private showPdf(url: string, seq: number): void {
    this.http.head(url, { observe: 'response' }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (response) => {
        const responseType = (response.headers.get('content-type') ?? '').toLowerCase();
        if (seq === this.requestSeq && responseType.startsWith('application/pdf')) {
          this.show('pdf', url);
        }
      },
      error: () => {
        // leave the noPreview template in place
      }
    });
  }

}
