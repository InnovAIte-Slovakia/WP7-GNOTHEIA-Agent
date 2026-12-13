import { Directive, Input, OnChanges, Self, SimpleChanges } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { ComponentStore } from '@ngrx/component-store';
import { FormEditorComponent } from './form-editor.component';


export interface IMemoryWriteComponentStore {
  createItem: (item) => void;
  updateItem: (item, origItem) => void;
  deleteItem: (item, origItem) => void;
}

@UntilDestroy()
@Directive({
  selector: '[formEditorMemoryStore]',
  standalone: false
})
export class FormEditorMemoryStoreDirective implements OnChanges {

  @Input() public formEditorMemoryStore: ComponentStore<any> & IMemoryWriteComponentStore;

  constructor(@Self() private formEditor: FormEditorComponent) {
  }

  ngOnChanges(changes: SimpleChanges): void {
    // malo by to ist aj cez host binding, ale nejak to nejde

    if ('formEditorMemoryStore' in changes && this.formEditorMemoryStore) {

      this.formEditor.saveRecord
        .pipe(untilDestroyed(this))
        .subscribe((evt) => evt.update ? this.formEditorMemoryStore.updateItem(evt.record, evt.recordOrig) : this.formEditorMemoryStore.createItem(evt.record));

      this.formEditor.deleteRecord
        .pipe(untilDestroyed(this))
        .subscribe((evt) => this.formEditorMemoryStore.deleteItem(evt.record, evt.recordOrig));

    }
  }



}

