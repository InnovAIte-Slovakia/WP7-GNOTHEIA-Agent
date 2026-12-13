import { ChangeDetectionStrategy, Component, Inject, InjectionToken, Input, OnChanges, Optional, SimpleChanges } from '@angular/core';
import { isArray, template } from 'lodash-es';

export interface ITextConfig { // more props can be added as needed
  labelAsTitle?: boolean;
}
export const TEXT_CONFIG = new InjectionToken<ITextConfig>('TEXT_CONFIG');

@Component({
  selector: 'app-text',
  template: `<span [class]="labelClass" [style]="labelStyle" [attr.title]="labelAsTitle ? (label ? label : (labelCode | translate)) : null">
        @if (link || linkUrl) {
          <a [routerLink]="link || linkUrl" class="lab-content">{{ (label ? label : (labelCode | translate)) }}</a>
        }
        @if (!link && !linkUrl) {
          <span class="lab-content">{{ (label ? label : (labelCode | translate)) }}</span>
        }
        @if (tooltipCode) {
          <span class="fa tooltip-icon" [ngClass]="tooltipIconClass" aria-hidden="true" [tooltip]="tooltipTemplate" container="body"></span>
        }
      </span>
      <span [class]="txtClass" [style]="txtStyle"><ng-content></ng-content></span>
      <ng-template #tooltipTemplate>
        <div innerHtml="{{tooltipCode | translate}}"></div>
      </ng-template>
      `,
  preserveWhitespaces: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class TextComponent implements OnChanges {

  @Input() label: string;
  @Input() labelCode: string;
  @Input() txtStyle: string;
  @Input() txtClass = 'txt';
  @Input() labelStyle: string;
  @Input() labelClass = 'lab';
  @Input() linkTemplate: string; // use p0,p1 as params
  @Input() linkParams: string | string[];
  @Input() linkUrl: string;
  @Input() public labelAsTitle = false;
  @Input() tooltipCode: string;
  @Input() public tooltipType = 'info';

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

  public get tooltipIconClass() {
    const classMap = {
      warning: 'fa-exclamation-circle text-warning'
    };

    return classMap[this.tooltipType] || 'fa-question-circle text-info';
  }
}
