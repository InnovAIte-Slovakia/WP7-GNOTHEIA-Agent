import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, HostBinding, Input } from '@angular/core';
import { IBreadcrumbItem } from '@gdf/ng-base/components/redux-page-base';
import { NG_SELECT_ADJUST_POSITION } from '@gjax/ng-core/directives/ng-select-adjust-position.directive';
import { PositioningService } from 'ngx-bootstrap/positioning';
import { Subject } from 'rxjs';

let PAGE_ID = 0;

@Component({
  selector: 'app-page',
  templateUrl: './page.component.html',
  styleUrls: ['./page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_SELECT_ADJUST_POSITION, useFactory: (page: PageComponent) => page.adjustPostion$, deps: [PageComponent] }
  ],
  standalone: false
})
export class PageComponent implements AfterViewInit {
  @Input() hideHeader = false;
  @Input() hideFooter = false;
  @Input() hideLeftMenu = false;
  @Input() loading = false;
  @Input() msgErr: string;
  @Input() h2: string;
  @Input() h3: string;
  @Input() breadcrumbs: IBreadcrumbItem[];
  @Input() tabbedScreen = false;

  @HostBinding('attr.tabindex') tabindex = 0;
  @HostBinding('attr.id') pageId = `PAGE_${++PAGE_ID}`;

  public adjustPostion$ = new Subject<void>();

  constructor(private elemRef: ElementRef<HTMLElement>, private cd: ChangeDetectorRef, private positioning: PositioningService) {
  }

  ngAfterViewInit(): void {
    this.elemRef.nativeElement.focus({});
    this.tabindex = - 1;
    this.cd.markForCheck();
  }

  positionBsComponents() {
    this.positioning.calcPosition();
    this.adjustPostion$.next();
  }

}
