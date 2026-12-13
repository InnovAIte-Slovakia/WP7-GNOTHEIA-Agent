import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { IBreadcrumbItem } from '../components/redux-page-base';

@Injectable({ providedIn: 'root' })
export class BreadcrumbsService {

  public breadcrumbs$ = new Subject<IBreadcrumbItem[]>();

  public updateBreadcrumbs(value: IBreadcrumbItem[]) {
    this.breadcrumbs$.next(value);
  }
}



