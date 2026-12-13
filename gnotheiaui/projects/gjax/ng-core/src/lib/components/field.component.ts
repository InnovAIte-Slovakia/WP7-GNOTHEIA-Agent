// Generated/modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash
// canonical ngx-bootstrap import)
// eslint-disable-next-line max-len
import { AfterContentInit, ChangeDetectorRef, Component, ContentChild, ElementRef, HostBinding, Inject, InjectionToken, Input, Optional, Renderer2, TemplateRef, inject, ChangeDetectionStrategy } from '@angular/core';
import { NgModel, RequiredValidator } from '@angular/forms';
import { NgSelectComponent } from '@ng-select/ng-select';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { DateControlDirective, DateMonthYearControlDirective, DateTimeControlDirective, ValidationMessagesDirective } from '../directives';
import { ValidationService } from '../services';


export interface IFieldConfig { // more props can be added as needed
  errorOnDirty?: boolean;
  labelAsTitle?: boolean;
  defaultMaxLength?: number;
  defaultTextareaMaxLength?: number;
}
export const FIELD_CONFIG = new InjectionToken<IFieldConfig>('FIELD_CONFIG');

@Component({
  selector: 'field',
  styleUrls: ['./field.component.scss'],
  templateUrl: './field.component.html',
  providers: [
    ValidationService
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class FieldComponent implements AfterContentInit {
  public modalRef: BsModalRef;

  private renderer = inject(Renderer2);

  @Input()
  public label: string;

  @Input()
  public labelCode: string;

  @Input()
  public labelSuffix: string;

  @Input()
  public labelSuffixCode: string;

  @Input()
  public labelHref: string | string[];

  @Input()
  public labelHrefInNewTab = true;

  @Input()
  public labelNewHref: string;

  @Input()
  public labelNew: string;

  @Input()
  public labelNewHrefInNewTab = true;

  @Input()
  public class = '';

  @Input()
  public tooltipCode: string;

  @Input()
  public tooltipText: string;

  @Input()
  public tooltipType = 'info';

  @Input()
  public addonAfterCode: string;

  @Input()
  public addonBeforeCode: string;

  @Input()
  public customAddon: boolean;

  @Input()
  public tooltipAsDialog = false;

  @Input()
  public invalid = false;

  @Input()
  public noDateControlClass = false;

  @Input()
  public errorOnDirty = false;

  @Input()
  @HostBinding('class.d-contents')
  public displayContents = false;

  @Input()
  public alwaysShowError = false;

  @Input()
  public tooltipClick: () => void;

  @Input()
  public labelAsTitle = false;

  @Input()
  public defaultMaxLength: number;

  @Input()
  public defaultTextareaMaxLength: number;

  @Input()
  public showClearBtn = false;

  public id: string;

  @ContentChild(NgModel, { static: true })
  model: NgModel;

  @ContentChild(NgModel, { read: ElementRef, static: true })
  private formElementRef: ElementRef;

  @ContentChild(NgSelectComponent, { static: true })
  private selectComponent: NgSelectComponent;

  @ContentChild(ValidationMessagesDirective, { static: true })
  private validationMessages: ValidationMessagesDirective;

  @ContentChild(DateTimeControlDirective)
  public dateTimeControl: DateTimeControlDirective; // to set class

  @ContentChild(DateControlDirective)
  public dateControl: DateControlDirective; // to set class

  @ContentChild(DateMonthYearControlDirective)
  public dateMonthYearControl: DateMonthYearControlDirective; // to set class

  public get hasAddon() {
    return this.customAddon || this.addonAfterCode || this.addonBeforeCode;
  }

  public get tooltipIconClass() {
    const classMap = {
      warning: 'fa-exclamation-circle text-warning',
      error: 'fa-exclamation-circle text-danger',
    };

    return classMap[this.tooltipType] || 'fa-question-circle text-info';
  }

  public get labelClass() {
    return this.labelHref ? 'label-href' : null;
  }

  public openHrefInNewTab(inTab) {
    if (inTab) {
      return '_blank';
    }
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

  private get required() {
    const reqValidator = (this.model as any)._rawValidators
      .find((validator) => validator instanceof RequiredValidator);
    return !!reqValidator && !this.model.disabled && (
      ((reqValidator as RequiredValidator).required) ||
      ((reqValidator as RequiredValidator).required) === '');
  }

  get hasError(): boolean {
    const m = this.model;
    if (!m) { return false; }
    const form = m.formDirective;
    return (this.alwaysShowError || (form && form.submitted) || m.touched || (this.errorOnDirty && m.dirty)) && !m.valid && !m.disabled;
  }

  @HostBinding('class')
  get _class(): string {
    const classes = [
      'form-group',
      this.class,
      this.invalid ? 'field-invalid' : null,
      this.hasError ? 'is-invalid' : null,
      this.required ? 'required' : null,
      this.clearValue ? 'has-clear' : null,
      this.model?.value ? 'has-value' : null,
    ];
    return classes
      .filter((s) => !!s)
      .join(' ');
  }

  constructor(private validationService: ValidationService, public cd: ChangeDetectorRef, private modalService: BsModalService,
    @Optional() @Inject(FIELD_CONFIG) fieldConfig) {
    if (fieldConfig) {
      Object.assign(this, fieldConfig);
    }
  }

  public ngAfterContentInit() {
    const elem = this.formElementRef.nativeElement;
    if (this.selectComponent) {
      const generatedId = `ID_${Math.floor(Math.random() * 100000).toString()}`;
      this.selectComponent.labelForId.set(generatedId);
      this.id = generatedId;
    } else {
      this.id = elem.id;
      if (!this.id) {
        this.id = elem.id = `ID_${Math.floor(Math.random() * 100000).toString()}`;
      }
      if (this.defaultMaxLength && elem.tagName == 'INPUT' && elem.type == 'text' && !(elem.maxLength > 0)) {
        this.renderer.setAttribute(elem, 'maxlength', this.defaultMaxLength.toString());
      }
      if ((this.defaultTextareaMaxLength || this.defaultMaxLength) && elem.tagName == 'TEXTAREA' && !(elem.maxLength > 0)) {
        this.renderer.setAttribute(elem, 'maxlength', (this.defaultTextareaMaxLength || this.defaultMaxLength).toString());
      }
    }
    elem.classList.add('form-control');

    this.model.statusChanges.subscribe(() => this.cd.markForCheck());
  }

  public openModal(template: TemplateRef<any>) {
    if (this.tooltipClick) {
      this.tooltipClick();
    } else {
      this.modalRef = this.modalService.show(template);
    }
  }

  public clearValue() {
    this.model.control.setValue(null);
  }

}
