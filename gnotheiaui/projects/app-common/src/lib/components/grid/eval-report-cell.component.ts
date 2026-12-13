import { AgRendererComponent } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AppDialogService } from '@app/common/services/app-dialog.service';
import { TranslateService } from '@gjax/ng-translate';

// Grid cell: evaluation report button (evaluation history "VIEW" column opens the
// evaluation report dialog — prototype claim-detail.html eval history VIEW button)
// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
@Component({
  template: `
    <button type="button" class="eval-report-btn" [attr.title]="title" (click)="open()">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M15 3h6v6"/>
        <path d="M10 14 21 3"/>
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      </svg>
    </button>
  `,
  styles: [`
    .eval-report-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      padding: 0;
      border: none;
      border-radius: 5px;
      background-color: transparent;
      color: #edecf0;
      cursor: pointer;
      transition: color 0.3s, background-color 0.3s;
    }
    .eval-report-btn:hover {
      color: #ee3b76;
      background-color: #28243a;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class EvalReportCellComponent implements AgRendererComponent {

  protected i18n = inject(TranslateService);
  private appDialog = inject(AppDialogService);

  data: any = {};
  title = '';

  agInit(params: ICellRendererParams): void {
    this.data = params.data;
    this.title = this.i18n.translate('view');
  }

  refresh(): boolean { return true; }

  public open(): void {
    this.appDialog.evalReport(this.data);
  }

}