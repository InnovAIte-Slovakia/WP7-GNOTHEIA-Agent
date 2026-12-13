import { AfterContentInit, ChangeDetectionStrategy, Component, ContentChild, ElementRef, HostBinding, Input, Renderer2 } from '@angular/core';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'field-radio',
  templateUrl: './field-radio.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class FieldRadioComponent implements AfterContentInit {

  @ContentChild(NgModel, { read: ElementRef }) input: ElementRef<HTMLInputElement>;
  @ContentChild(NgModel, { static: true }) model: NgModel;

  @Input() label: string;
  @Input() labelCode: string;
  @Input() labelAsTitle = false;

  @Input() public invalid = false;
  @Input() public alwaysShowError = false;
  @Input() public errorOnDirty = false;

  id: string;

  @HostBinding('class')
  get _class(): string {
    const classes = [
      'form-group',
      this.invalid ? 'field-invalid' : null,
      this.hasError ? 'is-invalid' : null,
    ];
    return classes
      .filter((s) => !!s)
      .join(' ');
  }

  get hasError(): boolean {
    const m = this.model;
    if (!m) { return false; }
    const form = m.formDirective;
    const r = (this.alwaysShowError || (form && form.submitted) || m.touched || (this.errorOnDirty && m.dirty)) && !m.valid && !m.disabled;
    return r;
  }

  constructor(private renderer: Renderer2) { }

  ngAfterContentInit(): void {
    if (!this.input) {
      throw new Error('Input not found');
    }
    this.id = this.input.nativeElement.id;
    this.renderer.addClass(this.input.nativeElement, 'custom-control-input');
    if (!this.id) {
      this.id = `radio_${Math.round(Math.random() * 1000000)}`;
      this.renderer.setAttribute(this.input.nativeElement, 'id', this.id);
    }
  }


}

