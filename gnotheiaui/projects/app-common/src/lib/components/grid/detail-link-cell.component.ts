// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { AgRendererComponent } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslateService } from '@gjax/ng-translate';

@Component({
  template: `
    @if (url) {
      <a class="proto-detail-btn" [routerLink]="url" [queryParams]="queryParams" [title]="title">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
          <polyline points="15 3 21 3 21 9"/>
          <line x1="10" y1="14" x2="21" y2="3"/>
        </svg>
      </a>
    }
    `,
  styles: [`
    .proto-detail-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      color: #edeced;
      text-decoration: none;
      opacity: 0.75;
      transition: opacity 0.2s;
    }
    .proto-detail-btn:hover {
      opacity: 1;
      color: #ffffff;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class DetailLinkCellComponent implements AgRendererComponent {

  protected i18n = inject(TranslateService);

  url: string;
  icon = 'visibility';
  queryParams = null;
  title = this.i18n.translate('detail');

  agInit(props: ICellRendererParams & { url: string, icon?: string, queryParams?: any, title: string }): void {
    this.url = props.url;
    props.icon && (this.icon = props.icon);
    this.queryParams = props.queryParams;
    props.title && (this.title = props.title);
  }

  refresh(params: any): boolean { return true; }
  // afterGuiAttached?(params?: any): void {/* */ }

}

