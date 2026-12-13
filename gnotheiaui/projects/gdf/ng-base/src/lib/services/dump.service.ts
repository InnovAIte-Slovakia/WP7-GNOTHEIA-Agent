import { Injectable } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { DownloadService } from '@gjax/ng-core/services/download.service';
import dayjs from 'dayjs';
import { ReduxPage } from '../components/redux-page-base';
import { WndService } from './wnd.service';


@Injectable({ providedIn: 'root' })
export class DumpService {


  constructor(private wnd: WndService, private download: DownloadService, private router: Router) { }

  public downloadDump(routerOutlet: RouterOutlet) {

    const data = [];

    this.wnd.getIntancesForDump().slice(0).reverse().forEach(({ url, pageArguments, instance }) => {
      data.push('====================== MODAL COMPONENT =========================');
      data.push(url);
      data.push('---------------------- PAGE ARGS -------------------------------');
      data.push(JSON.stringify(pageArguments));
      data.push('---------------------- PAGE ARGS END ---------------------------');
      if (instance.content instanceof ReduxPage) {
        // if ((instance.component as any).store) {
        data.push('---------------------- STATE -------------------------------');
        data.push(JSON.stringify((instance.content.store as any).get()));
        data.push('---------------------- STATE END ---------------------------');
      }
      data.push('\n');
    });

    data.push('====================== MAIN =========================');
    data.push(this.router.routerState.snapshot.url);
    if (routerOutlet.component instanceof ReduxPage) {
      data.push('---------------------- STATE -------------------------------');
      data.push(JSON.stringify((routerOutlet.component.store as any).get()));
      data.push('---------------------- STATE END ---------------------------');
    }

    this.download.saveFile(`dump_${dayjs().toISOString()}.txt`, data.join('\n'), 'text/plain');
  }

}
