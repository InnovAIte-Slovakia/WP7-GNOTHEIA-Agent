// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { ChangeDetectorRef, Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { PublicLayoutComponent } from '@app/common/layout/public-layout';
import { TranslateService } from '@gjax/ng-translate';

@Component({
  template: `<div>
              <p>{{ 'loginErrorMsg' | translate }}</p>
              <p><a routerLink="/">{{ 'goToLogin' | translate }}</a></p>
            </div>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class LoginErrorPageComponent implements OnInit {

  constructor(private layout: PublicLayoutComponent, private i18n: TranslateService, private cd: ChangeDetectorRef) {

  }

  ngOnInit(): void {
    this.layout.subTitle = this.i18n.translate('loginErrorMsg');
    this.cd.detectChanges();
  }
}
