import { ComponentRef } from '@angular/core';
import { ActivatedRouteSnapshot, DetachedRouteHandle, RouteReuseStrategy } from '@angular/router';
import { debounce } from 'lodash-es';
import { ReduxPage } from '../components/redux-page-base';

export interface ReattachedPage {
  reattachedRoute(...any): any
}

export class KeepLastPagesRouteReuseService implements RouteReuseStrategy {
  storedRouteHandles: { [key: string]: Array<{ key: string; handle: DetachedRouteHandle; reattachedRouteFn: () => void }> } = {
    DEFAULT: []
  };

  constructor(private defaultQueueSize, private otherQueuesSizes: { [key: string]: number } = {}) {
  }

  // public release() { // this is buggy, and also not needed, reattachedRouteFn will do what we needed this before
  //   this.storedRouteHandles.forEach(({ handle }) => this.deactivateOutlet(handle));
  //   this.storedRouteHandles = [];
  // }

  // Modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash:
  // ng22 router inherits parent route data into child ActivatedRouteSnapshots, so
  // future.data isMainLayout became true for every page under the layout and the strategy
  // reused the page-level ActivatedRoute between different pages (URL changed, view did not).
  // The flag is read from the route CONFIG's own data now.
  // AR: why there is first navigation with AppComponent? (!future.parent is beause of that)
  shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
    return !future.parent || (future.routeConfig?.data?.isMainLayout && curr.routeConfig?.data?.isMainLayout);
  }

  retrieve(route: ActivatedRouteSnapshot): DetachedRouteHandle | null {
    const entry = this.findStoredHandle(route);
    if (entry?.handle) {
      entry.reattachedRouteFn();
      return entry.handle;
    }
  }

  private findStoredHandle(route: ActivatedRouteSnapshot) {
    const currKey = this.getKey(route);
    const queue = route.data?.cacheQueue || 'DEFAULT';
    return this.storedRouteHandles[queue]?.find(({ key }) => key === currKey);
  }

  shouldAttach(route: ActivatedRouteSnapshot): boolean {
    return route.data?.allowCache && !!route.component && !!this.findStoredHandle(route);
  }

  shouldDetach(route: ActivatedRouteSnapshot): boolean {
    return route.data?.allowCache && !!route.component;
  }

  store(route: ActivatedRouteSnapshot, detachedTreeHandle: DetachedRouteHandle): void {
    const queueName = route.data?.cacheQueue || 'DEFAULT';
    const queue = this.storedRouteHandles[queueName] || (this.storedRouteHandles[queueName] = []);
    const currKey = this.getKey(route);

    const idx = queue.findIndex(({ key }) => key === currKey);
    if (~idx) {
      queue.push(queue[idx]);
      queue.splice(idx, 1);
      return; // already stored
    }

    const page = (detachedTreeHandle as any)?.componentRef?.instance;
    queue.push({
      key: this.getKey(route),
      handle: detachedTreeHandle,
      reattachedRouteFn: debounce(() => {
        page instanceof ReduxPage && page.refreshTitle();
        page?.store?.reattachedRoute?.();
      }, 100)
    });

    const queueSize = this.otherQueuesSizes[queueName] || this.defaultQueueSize;
    if (queue.length > queueSize) {
      this.deactivateOutlet(queue.shift().handle);
    }
  }

  private getPath({ routeConfig, parent, url }: ActivatedRouteSnapshot): string {
    const path = routeConfig?.path || '';
    const useResolvedUrl = routeConfig?.data?.useResolvedPath;
    return parent ? [this.getPath(parent), ...(useResolvedUrl ? url : [path])].filter(Boolean).join('/') : path;
  }

  private getKey(route: ActivatedRouteSnapshot) {
    // return `${this.getPath(route)}__${route.queryParams.h}`;
    return this.getPath(route);
  }

  private deactivateOutlet(handle: DetachedRouteHandle) {
    // https://github.com/angular/angular/issues/16713
    // this is hacky
    const componentRef: ComponentRef<any> = (handle as any).componentRef;
    componentRef && componentRef.destroy();
  }
}

// @Injectable({ providedIn: 'root' })
// // we must identify certain instance of page, so add something to URL
// export class CheckCachableRoute implements CanActivate {
//   constructor(private router: Router) { }

//   canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): true | UrlTree {
//     if (route.queryParams.h) {
//       return true;
//     }
//     return this.router.createUrlTree([route.routeConfig.path], { queryParams: { ...route.queryParams, h: `${this.hash()}` } });
//   }

//   private hash() { // some naive impl from stackoverflow
//     const str = `${Math.random()}`;
//     let a = 0;
//     for (let c = str.length; c > 0; c--) {
//       a += str.charCodeAt(c);
//       a += a << 10, a ^= a >> 6;
//     }
//     a += a << 3; a ^= a >> 11;
//     return ((a + (a << 15) & 4294967295) >>> 0).toString(16);
//   }
// }
