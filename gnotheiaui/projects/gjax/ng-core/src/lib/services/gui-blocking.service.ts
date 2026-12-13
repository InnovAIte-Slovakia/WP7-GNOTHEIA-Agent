import { HttpRequest } from '@angular/common/http';
import { EventEmitter, Inject, Injectable, InjectionToken, Optional } from '@angular/core';

export interface IBlockEvent {
  id: string;
  method: string;
  url: string;
  [key: string]: any;
}

export type GuiBlockingEventResolver = (req: HttpRequest<any>) => any;

export const APP_GUI_BLOCKING_EVENT_RESOLVER = new InjectionToken<GuiBlockingEventResolver>('app-gui-blocking-event-resolver');

@Injectable()
export class GuiBlockingService {
  public onBlock = new EventEmitter<IBlockEvent>();
  public onUnblock = new EventEmitter<IBlockEvent>();

  constructor(@Inject(APP_GUI_BLOCKING_EVENT_RESOLVER) @Optional() private eventResolver: GuiBlockingEventResolver) {
  }

  private counter = 0;
  private delay = 300; // delay some ms so subsequent calls would not cause unblock and block (now it happens)

  public getBlockEvent(req: HttpRequest<any>): IBlockEvent {
    const id = `req_${++this.counter}`;
    const { method, url } = req;

    const event = { id, method, url };
    if (this.eventResolver) {
      Object.assign(event, this.eventResolver(req));
    }
    return event;
  }

  public block(obj: IBlockEvent) {
    this.onBlock.next(obj);
  }

  public unblock(obj: IBlockEvent) {
    this.delay ? setTimeout(() => this.onUnblock.next(obj), this.delay) : this.onUnblock.next(obj);
  }

  public async blockAsyncOp<T>(fn: () => Promise<T>): Promise<T> {
    const blockEvt = { id: `${Math.random()}`, method: null, url: null };
    this.block(blockEvt);
    try {
      return await fn();
    } finally {
      this.unblock(blockEvt);
    }
  }

  public async blockPromise<T>(promise: Promise<T>): Promise<T> {
    const blockEvt = { id: `${Math.random()}`, method: null, url: null };
    this.block(blockEvt);
    try {
      return await promise;
    } finally {
      this.unblock(blockEvt);
    }
  }
}
