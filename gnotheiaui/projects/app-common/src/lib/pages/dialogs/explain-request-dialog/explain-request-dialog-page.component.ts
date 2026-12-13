import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ReduxPage } from '@gdf/ng-base/components/redux-page-base';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { ExplainRequestDialogPageState, ExplainRequestDialogPageStore } from './explain-request-dialog-page.store';

@Component({
  selector: 'explain-request-dialog-page',
  styleUrls: ['./explain-request-dialog-page.component.scss'],
  templateUrl: './explain-request-dialog-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    ExplainRequestDialogPageStore,
    { provide: PageStore, useExisting: ExplainRequestDialogPageStore },
  ],
  standalone: false
})
export class ExplainRequestDialogPageComponent extends ReduxPage<ExplainRequestDialogPageState, ExplainRequestDialogPageStore> {

  @ViewChild(NgForm, { static: true })
  private form: NgForm;

  constructor() {
    super();
    this.pageTitle = this.i18n.translate('pleaseSpecifyYourRequest');
  }

  public submit() {
    if (this.form.invalid) {
      this.form.control.markAllAsTouched();
      this.focusFirstInvalidField();
      return;
    }
    this.modalComponent.close(this.state.data.text);
  }

}
