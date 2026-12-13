import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'pager',
  styleUrls: ['./pager.component.scss'],
  templateUrl: './pager.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class PagerComponent {
  @Input() public hasNext = false;
  @Input() public hasPrev = false;
  @Input() public currentPage: number;
  @Input() public pagesCount: number;

  @Output() public next = new EventEmitter();
  @Output() public prev = new EventEmitter();
  @Output() public page = new EventEmitter();

  public startPage;
  public endPage;

  public get pages() {
    const visiblePages = 5;

    let min = this.currentPage - 2;
    if (min + (visiblePages - 1) > this.pagesCount) {
      min = this.pagesCount - visiblePages + 1;
    }
    if (min < 1) {
      min = 1;
    }

    const result = [];
    let max = min + visiblePages - 1;
    if (max > this.pagesCount) {
      max = this.pagesCount;
    }

    for (let i = min; i <= max; i++) {
      result.push(i);
    }

    this.startPage = min;
    this.endPage = max;

    return result;
  }

  public handlePrev(evt: Event) {
    evt.preventDefault();
    evt.stopPropagation();
    this.hasPrev && this.prev.emit();
  }

  public handleNext(evt: Event) {
    evt.preventDefault();
    evt.stopPropagation();
    this.hasNext && this.next.emit();
  }

  public handlePage(evt: Event, index) {
    evt.preventDefault();
    evt.stopPropagation();
    this.page.emit({
      page: index
    });
  }
}
