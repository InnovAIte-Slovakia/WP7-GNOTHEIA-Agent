import {
  HttpContextToken,
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest, HttpResponse
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { HeartbeatService } from '../../services/heartbeat.service';

export const NO_HEARTBEAT = new HttpContextToken(() => false);

@Injectable()
export class HeartbeatInterceptor implements HttpInterceptor {

  constructor(private heartbeatService: HeartbeatService) { }

  public intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const noHeartbeat = req.context.get(NO_HEARTBEAT);
    return next.handle(req).pipe(
      tap((evt) => this.handle(evt, HttpResponse, noHeartbeat), (evt) => this.handle(evt, HttpErrorResponse, noHeartbeat))
    );
  }

  private handle(evt, expectedClass, noHeartbeat) {
    evt instanceof expectedClass && !noHeartbeat && this.heartbeatService.announceActivity();
  }

}
