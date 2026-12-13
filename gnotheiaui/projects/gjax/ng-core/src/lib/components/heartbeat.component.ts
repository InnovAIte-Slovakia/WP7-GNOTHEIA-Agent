import { ChangeDetectionStrategy, Component, HostBinding, Input } from '@angular/core';
import { AppConfig, IAppConfig } from '../app-config';
import { LoginService } from '../services';

@Component({
  selector: 'heartbeat',
  styleUrls: ['./heartbeat.component.scss'],
  templateUrl: './heartbeat.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class HeartbeatComponent {

  private config: IAppConfig;

  @Input() public remainingSessionSeconds: number;
  public maxSessionSeconds: number;

  public get remainingSessionMinutes(): number[] {
    return [Math.ceil(this.remainingSessionSeconds / 60)];
  }

  public get percentage(): string {
    return `${Math.floor(this.remainingSessionSeconds / this.maxSessionSeconds * 100)}%`;
  }

  @HostBinding('class.critical')
  public get isCritical(): boolean {
    return this.remainingSessionSeconds < (this.config.sessionTimeoutMinutesCritical * 60);
  }

  public constructor(private loginService: LoginService, appConfig: AppConfig) {
    this.config = appConfig.get();
    this.maxSessionSeconds = this.maxSessionSeconds || this.config.sessionTimeoutMinutes * 60;
  }

  public hClick() {
    this.loginService.ping();
  }

}
