import { Directive, Input, OnChanges, Self, SimpleChanges } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { ComponentStore } from '@ngrx/component-store';
import { FormEditorComponent } from './form-editor.component';


export interface IRestWriteComponentStore {
  createItem: (item) => void;
  updateItem: (item) => void;
  deleteItem: (item) => void;
}

@UntilDestroy()
@Directive({
  selector: '[formEditorRestStore]',
  standalone: false
})
export class FormEditorRestStoreDirective implements OnChanges {

  @Input() public formEditorRestStore: ComponentStore<any> & IRestWriteComponentStore;

  constructor(@Self() private formEditor: FormEditorComponent) {
  }

  ngOnChanges(changes: SimpleChanges): void {
    // malo by to ist aj cez host binding, ale nejak to nejde

    if ('formEditorRestStore' in changes && this.formEditorRestStore) {

      this.formEditor.asyncSubmit = true;

      this.formEditor.saveRecord
        .pipe(untilDestroyed(this))
        .subscribe((evt) => evt.update ? this.formEditorRestStore.updateItem(evt.record) : this.formEditorRestStore.createItem(evt.record));

      this.formEditor.deleteRecord
        .pipe(untilDestroyed(this))
        .subscribe((evt) => this.formEditorRestStore.deleteItem(evt.record));

    }
  }


}

