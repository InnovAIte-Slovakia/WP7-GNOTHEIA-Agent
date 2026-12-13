// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'not-found-page',
  template: `<app-public-layout subTitle="{{'notFoundMsg' | translate}}">
              <p>{{ 'notFoundMsg' | translate }}</p>
              <p><a routerLink="/">{{ 'homeLink' | translate }}</a></p>
            </app-public-layout>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class NotFoundPageComponent { }
