import { AfterContentInit, Component, ContentChild, ElementRef, HostBinding, Input, Renderer2, TemplateRef, ChangeDetectionStrategy } from '@angular/core';
import { NgModel } from '@angular/forms';
import { ValidationMessagesDirective, ValidationService } from '@gjax/ng-core';
import { RequiredTrueValidator } from '@gjax/ng-core/directives/validators/required-true.validator';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';

@Component({
  selector: 'field-chb',
  templateUrl: './field-chb.component.html',
  // changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ValidationService],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class FieldChbComponent implements AfterContentInit {

  @ContentChild(NgModel, { read: ElementRef }) input: ElementRef<HTMLInputElement>;
  @ContentChild(NgModel, { static: true }) model: NgModel;

  @Input() label: string;
  @Input() labelCode: string;
  @Input() labelAsTitle = false;
  @Input() public tooltipCode: string;
  @Input() public tooltipText: string;
  @Input() public tooltipType = 'info';
  @Input() public tooltipAsDialog = false;
  @Input() public tooltipClick: () => void;
  @Input() public invalid = false;
  @Input() public alwaysShowError = false;
  @Input() public errorOnDirty = false;

  @ContentChild(ValidationMessagesDirective, { static: true })
  private validationMessages: ValidationMessagesDirective;

  id: string;
  public modalRef: BsModalRef;

  constructor(private renderer: Renderer2, private modalService: BsModalService, private validationService: ValidationService) { }

  ngAfterContentInit(): void {
    if (!this.input) {
      throw new Error('Input not found');
    }
    this.id = this.input.nativeElement.id;
    this.renderer.addClass(this.input.nativeElement, 'custom-control-input');
    if (!this.id) {
      this.id = `chb_${Math.round(Math.random() * 1000000)}`;
      this.renderer.setAttribute(this.input.nativeElement, 'id', this.id);
    }
  }

  public get tooltipIconClass() {
    const classMap = {
      warning: 'fa-exclamation-circle text-warning'
    };

    return classMap[this.tooltipType] || 'fa-question-circle text-info';
  }

  public openModal(template: TemplateRef<any>) {
    if (this.tooltipClick) {
      this.tooltipClick();
    } else {
      this.modalRef = this.modalService.show(template);
    }
  }

  get hasError(): boolean {
    const m = this.model;
    if (!m) { return false; }
    const form = m.formDirective;
    const r = (this.alwaysShowError || (form && form.submitted) || m.touched || (this.errorOnDirty && m.dirty)) && !m.valid && !m.disabled;
    return r;
  }

  private get required() {
    const reqValidator = (this.model as any)._rawValidators
      .find((validator) => validator instanceof RequiredTrueValidator);
    return !!reqValidator && !this.model.disabled && (
      ((reqValidator as RequiredTrueValidator).requiredTrue) ||
      ((reqValidator as RequiredTrueValidator).requiredTrue) === '');
  }

  @HostBinding('class')
  get _class(): string {
    const classes = [
      'form-group',
      this.invalid ? 'field-invalid' : null,
      this.hasError ? 'is-invalid' : null,
      this.required ? 'required' : null,
    ];
    return classes
      .filter((s) => !!s)
      .join(' ');
  }

  get errorMessage() {
    const m = this.model;
    if (!m) { return; }

    const messages = Object.entries(m.errors).reduce((arr: string[], [prop, val]) => {
      const validationMessages = this.validationMessages && this.validationMessages.validationMessages;
      arr.push(this.validationService.getValidatorErrorMessage(prop, val, validationMessages));
      return arr;
    }, []);

    return messages[0]; // we display only first (if it exists)
  }


}

