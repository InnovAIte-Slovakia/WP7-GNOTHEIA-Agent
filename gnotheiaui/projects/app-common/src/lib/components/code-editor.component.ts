// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import {
  AfterViewInit,
  Component,
  ElementRef,
  forwardRef,
  OnDestroy,
  ViewChild,
  ChangeDetectionStrategy
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Compartment, EditorState } from '@codemirror/state';
import { EditorView } from '@codemirror/view';
import { basicSetup } from 'codemirror';
import { sbvr, sbvrTheme } from './code-editor-sbvr-lang';

@Component({
  selector: 'code-editor',
  styleUrls: ['./code-editor.component.scss'],
  templateUrl: './code-editor.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CodeEditorComponent),
      multi: true,
    },
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class CodeEditorComponent implements ControlValueAccessor, AfterViewInit, OnDestroy {

  @ViewChild('editorContainer') editorContainer: ElementRef;

  private view?: EditorView;
  private value: string = '';
  private editableCompartment = new Compartment();
  private highlightCompartment = new Compartment();
  private isDisabled = false;

  onChange: any = () => { /* */ };
  onTouched: any = () => { /* */ };

  ngAfterViewInit() {
    this.view = new EditorView({
      state: EditorState.create({
        doc: this.value,
        extensions: [
          basicSetup,
          this.highlightCompartment.of([sbvr(), sbvrTheme]),
          this.editableCompartment.of(EditorView.editable.of(!this.isDisabled)),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) {
              const newValue = update.state.doc.toString();
              if (this.value !== newValue) {
                this.value = newValue;
                this.onChange(newValue);
              }
            }
          }),
          EditorView.domEventHandlers({
            blur: () => {
              this.onTouched();
            },
          }),
        ],
      }),
      parent: this.editorContainer.nativeElement,
    });
  }

  ngOnDestroy() {
    this.view?.destroy();
  }

  writeValue(value: string) {
    this.value = value || '';
    if (this.view && this.value !== this.view.state.doc.toString()) {
      this.view.dispatch({
        changes: {
          from: 0,
          to: this.view.state.doc.length,
          insert: this.value,
        },
      });
    }
  }

  registerOnChange(fn) {
    this.onChange = fn;
  }

  registerOnTouched(fn) {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean) {
    this.isDisabled = isDisabled;
    if (!this.view) {
      return;
    }
    this.view.dispatch({
      effects: [
        this.editableCompartment.reconfigure(EditorView.editable.of(!isDisabled)),
        this.highlightCompartment.reconfigure(isDisabled ? [] : [sbvr(), sbvrTheme])
      ]
    });

    const container = this.editorContainer.nativeElement;
    if (isDisabled) {
      container.classList.add('disabled');
    } else {
      container.classList.remove('disabled');
    }
  }

}
