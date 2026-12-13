import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ReduxPage } from '@gdf/ng-base/components/redux-page-base';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { TextInputDialogPageState, TextInputDialogPageStore } from './text-input-dialog-page.store';

@Component({
  selector: 'text-input-dialog-page',
  styleUrls: ['./text-input-dialog-page.component.scss'],
  templateUrl: './text-input-dialog-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    TextInputDialogPageStore,
    { provide: PageStore, useExisting: TextInputDialogPageStore },
  ],
  standalone: false
})
export class TextInputDialogPageComponent extends ReduxPage<TextInputDialogPageState, TextInputDialogPageStore> {

  @ViewChild(NgForm, { static: true })
  private form: NgForm;

  constructor() {
    super();
    this.pageTitle = this.i18n.translate(this.state.queryParams.titleCode);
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
