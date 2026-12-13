import { ChangeDetectionStrategy, Component } from '@angular/core';
// --- setup ngx bootstrap ---
import { AppComponentBase } from '@app/common/app.component-base';


@Component({
  selector: 'app-root',
  styleUrls: ['./app.component.scss'],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class AppComponent extends AppComponentBase {


}
