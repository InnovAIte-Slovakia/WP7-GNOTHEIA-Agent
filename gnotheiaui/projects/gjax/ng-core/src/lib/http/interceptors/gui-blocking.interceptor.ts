// Generated/modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/deepseek-v4.1-flash
import { HttpContextToken, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Inject, Injectable, InjectionToken, Optional } from '@angular/core';
import { Observable, Observer } from 'rxjs';
import { GuiBlockingService } from '../../services/gui-blocking.service';

export const NO_GUI_BLOCKING = new HttpContextToken<boolean>(() => false);

/**
 * A blacklist entry is either a substring of the request URL or a RegExp tested against the full URL.
 */
export type GuiBlockingUrlMatcher = string | RegExp;

/**
 * URLs matching any entry are never blocked (e.g. silent token renewal requests that must not
 * flash the GUI blocking overlay). Provide it from any module:
 *
 * ```ts
 * { provide: APP_GUI_BLOCKING_URL_BLACKLIST, useValue: ['/protocol/openid-connect/token'] }
 * ```
 */
export const APP_GUI_BLOCKING_URL_BLACKLIST = new InjectionToken<readonly GuiBlockingUrlMatcher[]>('app-gui-blocking-url-blacklist');

@Injectable()
export class GuiBlockingInterceptor implements HttpInterceptor {

  constructor(
    private guiBlocking: GuiBlockingService,
    @Optional() @Inject(APP_GUI_BLOCKING_URL_BLACKLIST) private urlBlacklist?: readonly GuiBlockingUrlMatcher[]
  ) { }

  public intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const blockObj = this.guiBlocking.getBlockEvent(req);

    const noBlocking = req.context.get(NO_GUI_BLOCKING) || this.isUrlBlacklisted(req.url);
    !noBlocking && this.guiBlocking.block(blockObj);

    return new Observable((observer: Observer<any>) => {
      const subscription = next.handle(req).subscribe(observer);
      return () => {
        // unsubscribe is the best place to catch all http calls (even cancelled ones, that are otherwise lost)
        !noBlocking && this.guiBlocking.unblock(blockObj);
        subscription.unsubscribe();
      };
    });
  }

  private isUrlBlacklisted(url: string): boolean {
    return !!this.urlBlacklist?.some((matcher) => typeof matcher === 'string' ? url.includes(matcher) : matcher.test(url));
  }

}
