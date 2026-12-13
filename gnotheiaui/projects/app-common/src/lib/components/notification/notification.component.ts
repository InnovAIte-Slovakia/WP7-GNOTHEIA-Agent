import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export interface INotification {
  message: string;
  type: { code: 'INFO' | 'WARNING' | 'ERROR'; name: string }
}

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class NotificationComponent {

  @Input({ required: true }) notifications: INotification[];

  typeToClass = {
    // ERROR: 'msg-err',
    // WARNING: 'msg-warn',
    // INFO: 'msg-info',
    ERROR: 'toast-error',
    WARNING: 'toast-warning',
    INFO: 'toast-info',
  };

}
