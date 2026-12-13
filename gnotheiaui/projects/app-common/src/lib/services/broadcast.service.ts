import { inject, Injectable, InjectionToken, OnDestroy } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { filter, map } from 'rxjs/operators';

export const APP_BROADCAST_CHANNEL = new InjectionToken<string>('app-broadcast-channel', {
  factory: () => 'app-broadcast-channel',
});

export interface BroadcastMessage<T = any> {
  key: string;
  data?: T;
}

@Injectable({ providedIn: 'root' })
export class BroadcastService implements OnDestroy {
  private readonly messages$ = new Subject<BroadcastMessage>();
  private broadcastChannel?: BroadcastChannel;
  private broadcastChannelName = inject(APP_BROADCAST_CHANNEL);

  constructor() {
    if ('BroadcastChannel' in window) {
      try {
        this.broadcastChannel = new BroadcastChannel(this.broadcastChannelName);
        this.broadcastChannel.onmessage = (event) => this.messages$.next(event.data);
      } catch (error) {
        console.warn('BroadcastChannel not available:', error);
      }
    }
  }

  publish<T>(key: string, data?: T): void {
    const message: BroadcastMessage<T> = { key, data };
    if (this.broadcastChannel) {
      this.broadcastChannel.postMessage(message);
    }
  }

  on<T>(key: string): Observable<T> {
    return this.messages$.asObservable().pipe(
      filter((message) => message.key === key),
      map((message) => message.data as T)
    );
  }

  ngOnDestroy(): void {
    if (this.broadcastChannel) this.broadcastChannel.close();
    this.messages$.complete();
  }

}
