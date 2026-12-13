import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReduxPage } from '@gdf/ng-base/components/redux-page-base';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { ReasonPickerDialogPageState, ReasonPickerDialogPageStore } from './reason-picker-dialog-page.store';

const MAX_SELECTED_REASONS = 3;

// Select feedback reasons dialog — moved from poly-context detail (inline modal) to AppDialogService
// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
@Component({
  selector: 'reason-picker-dialog-page',
  styleUrls: ['./reason-picker-dialog-page.component.scss'],
  templateUrl: './reason-picker-dialog-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    ReasonPickerDialogPageStore,
    { provide: PageStore, useExisting: ReasonPickerDialogPageStore },
  ],
  standalone: false
})
export class ReasonPickerDialogPageComponent extends ReduxPage<ReasonPickerDialogPageState, ReasonPickerDialogPageStore> {

  public draftReasons: string[] = [];

  constructor() {
    super();
    this.pageTitle = this.i18n.translate('reasonPickerTitle');
    this.draftReasons = [...(this.state?.queryParams?.data?.selected ?? [])].slice(0, MAX_SELECTED_REASONS);
  }

  public toggleDraftReason(code: string) {
    const index = this.draftReasons.indexOf(code);
    if (index >= 0) {
      this.draftReasons.splice(index, 1);
    } else if (this.draftReasons.length < MAX_SELECTED_REASONS) {
      this.draftReasons.push(code);
    }
  }

  public isDraftDisabled(code: string): boolean {
    return !this.draftReasons.includes(code) && this.draftReasons.length >= MAX_SELECTED_REASONS;
  }

  public apply() {
    if (!this.draftReasons.length) {
      return;
    }
    this.modalComponent.close([...this.draftReasons]);
  }

  public cancel() {
    this.modalComponent.close(null);
  }

}