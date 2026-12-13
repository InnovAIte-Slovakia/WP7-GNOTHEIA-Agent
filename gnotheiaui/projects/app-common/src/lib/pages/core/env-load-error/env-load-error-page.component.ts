// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { ChangeDetectorRef, Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { PublicLayoutComponent } from '@app/common/layout/public-layout';
import { AuthService } from '@app/common/services/auth.service';
import { TranslateService } from '@gjax/ng-translate';
import { Uri } from '@gjax/uri';

@Component({
  template: `<div>
              <p>{{ msg | translate }}</p>
              <p>
                <a routerLink="/">{{ 'tryAgain' | translate }}</a>
                <a (click)="logout()">{{ 'logout' | translate }}</a>
              </p>
            </div>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class EnvLoadErrorPageComponent implements OnInit {

  constructor(private layout: PublicLayoutComponent, private i18n: TranslateService, private cd: ChangeDetectorRef,
    private authService: AuthService, private router: Router) {
  }

  msg: string;

  ngOnInit(): void {
    const is503 = (Uri.getQuery(this.router.routerState.snapshot.url, true) as any)?.status == 503;
    this.msg = this.layout.subTitle = this.i18n.translate(is503 ? 'envLoadErrorMsg503' : 'envLoadErrorMsg');
    this.cd.detectChanges();
  }

  reload() {
    window.location.reload();
  }

  logout() {
    this.authService.logout();
  }
}
