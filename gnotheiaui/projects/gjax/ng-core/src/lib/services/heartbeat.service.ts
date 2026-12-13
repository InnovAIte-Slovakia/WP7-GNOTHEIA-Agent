import { EventEmitter, Injectable } from '@angular/core';

import { BehaviorSubject, combineLatest, interval, Observable, Subject, timer } from 'rxjs';
import { filter, map, startWith } from 'rxjs/operators';
import { AppConfig } from '../app-config';
import { EnvInfoService } from './env-info.service';


const GLOBAL_ACTIVITY_INTERVAL_MS = 1 * 1000; // 1s

const lastActivity$ = new BehaviorSubject<Date>(new Date()); // singleton

@Injectable()
export class HeartbeatService {

  public static STORAGE_KEY_LOGOUT = 'logout';
  public static STORAGE_KEY_LOGIN = 'login';

  public remainingSessionSeconds$: Observable<number> = new Subject<number>();

  public logout = new EventEmitter();
  public loginInOtherTab = new EventEmitter();

  constructor(appConfig: AppConfig, envInfoSvc: EnvInfoService) {
    const config = appConfig.get();

    if (!config.sessionTimeoutMinutes) {
      this.announceActivity(); // initial value
      return;
    }
    const sessionTimeoutSeconds = config.sessionTimeoutMinutes * 60;
    const haertbeatIntervalMs = sessionTimeoutSeconds / 100 * 1000; // max / 100 (so each % is visible)
    this.remainingSessionSeconds$ = combineLatest([timer(0, haertbeatIntervalMs), lastActivity$]).pipe(
      map(([_interval, lastActivity]) => {
        const remainingSessionSeconds = sessionTimeoutSeconds - Math.floor((+new Date() - +lastActivity) / 1000);
        if (remainingSessionSeconds <= 0) {
          this.logout.emit(true);
        }
        return remainingSessionSeconds;
      }),
      //shareReplay()
    );
    this.announceActivity(); // initial value
  }

  /** use when config.sessionTimeoutMinutes is not provided (0 or null)  */
  public setSessionTimeoutMinutes(sessionTimeoutMinutes: number) {
    const sessionTimeoutSeconds = sessionTimeoutMinutes * 60;
    const haertbeatIntervalMs = sessionTimeoutSeconds / 100 * 1000; // max / 100 (so each % is visible)
    combineLatest([interval(haertbeatIntervalMs).pipe(startWith(0)), lastActivity$]).pipe(
      map(([_interval, lastActivity]) => {
        const remainingSessionSeconds = sessionTimeoutSeconds - Math.floor((+new Date() - +lastActivity) / 1000);
        if (remainingSessionSeconds <= 0) {
          this.logout.emit(true);
        }
        return remainingSessionSeconds;
      }),
      //shareReplay()
    ).subscribe(this.remainingSessionSeconds$ as Subject<number>);
    this.announceActivity();
  }

  public announceActivity(date?): void {
    date = date || new Date();
    lastActivity$.next(date);

    localStorage && localStorage.setItem('lastActivity', +date + '');
  }

  public monitorGlobalActivity() {
    if (!localStorage) { return; }
    const globalActivity$ = interval(GLOBAL_ACTIVITY_INTERVAL_MS).pipe(
      map(() => localStorage.getItem('lastActivity')),
      filter((lastActivityStr) => !!lastActivityStr),
      map((lastActivityStr) => new Date(+lastActivityStr))
    );

    return combineLatest([globalActivity$, lastActivity$]).pipe(
      filter(([globalActivity, lastActivity]) => globalActivity > lastActivity)
    ).subscribe(([globalActivity]) => this.announceActivity(globalActivity));
  }

  public monitorLogoutInOtherTab() {
    localStorage && localStorage.removeItem(HeartbeatService.STORAGE_KEY_LOGOUT); // clear prev logout
    return interval(GLOBAL_ACTIVITY_INTERVAL_MS).pipe(
      map(() => localStorage.getItem(HeartbeatService.STORAGE_KEY_LOGOUT)),
      filter((logout) => !!logout)
    ).subscribe(() => this.logout.emit(true));
  }

  public monitorLoginInOtherTab() {
    localStorage && localStorage.removeItem(HeartbeatService.STORAGE_KEY_LOGIN); // clear prev logout
    return interval(GLOBAL_ACTIVITY_INTERVAL_MS).pipe(
      map(() => localStorage.getItem(HeartbeatService.STORAGE_KEY_LOGIN)),
      filter((login) => !!login)
    ).subscribe(() => this.loginInOtherTab.emit(true));
  }
}
