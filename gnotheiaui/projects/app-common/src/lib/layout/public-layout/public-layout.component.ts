import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { APP_CHANGE_LANGUAGE, AppCommonState, AppState } from '@app/common/store';
import { AppConfig } from '@gjax/ng-core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';

@UntilDestroy()
@Component({
  selector: 'app-public-layout',
  styleUrls: ['./public-layout.component.scss'],
  templateUrl: './public-layout.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class PublicLayoutComponent implements OnInit {

  _subTitle: string;

  @Input() public set subTitle(subTitle: string) {
    this._subTitle = subTitle;
    this.cd.detectChanges();
  }

  public get subTitle() {
    return this._subTitle;
  }


  public globalState: AppCommonState;
  private readonly globalState$ = this.globalStore.select((appCommonState) => appCommonState);

  constructor(private cd: ChangeDetectorRef, private globalStore: Store<AppState>, private appConfig: AppConfig) {
  }

  ngOnInit(): void {
    this.globalState$.subscribe((state) => this.onStateChange(state));
  }

  public onStateChange({ appCommon }: AppState) {
    this.globalState = appCommon;
    this.cd.markForCheck();
  }

  public changeLanguage(lang: string) {
    this.globalStore.dispatch(APP_CHANGE_LANGUAGE(lang, this.appConfig.get()));
  }
}
