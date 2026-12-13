import { ChangeDetectionStrategy, Component, Inject, Input, OnChanges, Optional, SimpleChanges } from '@angular/core';
import { isArray, template } from 'lodash-es';
import { TEXT_CONFIG } from './text.component';

let COUNTER = 0;

@Component({
  selector: 'app-text-chb', // to be symetric with field & field-chb
  template: `
    <div class="custom-control custom-checkbox">
      <input [id]="id"  class="custom-control-input" type="checkbox" disabled [checked]="!!checked">
      <label [for]="id" class="custom-control-label">&#8203;</label>
      <label [for]="id" class="chb-label {{labelClass}}" [style]="labelStyle" title="{{ labelAsTitle ? (label ? label : (labelCode | translate)) : '' }}">
        @if (link) {
          <a [routerLink]="link">{{ (label ? label : (labelCode | translate)) }}</a>
        }
        @if (!link) {
          {{ (label ? label : (labelCode | translate)) }}
        }
      </label>
    </div>`,
  preserveWhitespaces: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class TextChbComponent implements OnChanges {


  @Input() label: string;
  @Input() labelCode: string;
  @Input() labelStyle: string;
  @Input() labelClass: string;
  @Input() checked: boolean;
  @Input() linkTemplate: string; // use p0,p1 as params
  @Input() linkParams: string | string[];
  @Input() public labelAsTitle = false;

  id = `appText${++COUNTER}`;
  link: string;

  constructor(@Optional() @Inject(TEXT_CONFIG) textConfig) {
    if (textConfig) {
      Object.assign(this, textConfig);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ('linkTemplate' in changes || 'linkParams' in changes) {
      const hasLink = this.linkTemplate && (isArray(this.linkParams) ? this.linkParams.every((p) => p != null) : this.linkParams != null);
      const params = [].concat(this.linkParams).reduce((o, val, i) => (o[`p${i}`] = val, o), {});
      this.link = hasLink ? template(this.linkTemplate)(params) : null;
    }
  }
}
