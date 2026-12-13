/**
 * A single tab page. It renders the passed template
 * via the @Input properties by using the ngTemplateOutlet
 * and ngTemplateOutletContext directives.
 */

import { AfterViewChecked, ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, Output, ViewChild, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'tab',
  styleUrls: ['./tab.component.scss'],
  templateUrl: './tab.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class TabComponent implements AfterViewChecked {
  @Input() label: string;
  @Input() subLabel: string;
  @Input() icon: string;
  @Input() active = false;
  @Input() code: string;
  @Input() unsaved: boolean;
  @Input() disabled: boolean;

  private _tabClass: string | string[];
  @Input() set tabClass(tabClass: string | string[]) {
    this._tabClass = Array.isArray(tabClass) ? tabClass.filter(Boolean).join(' ') : tabClass;
  }
  get tabClass() { return this._tabClass; }

  @Input() restoreScroll: boolean; // AR: EXPERIMENTAL: solution to scroll correctly after route reuse

  @Output() selected = new EventEmitter<void>();

  @ViewChild('pane') pane: ElementRef;

  scrollTop: number;

  constructor(public cd: ChangeDetectorRef) { }


  ngAfterViewChecked(): void {
    if (this.restoreScroll && this.pane.nativeElement.scrollTop != this.scrollTop && this.scrollTop != null) {
      this.pane.nativeElement.scrollTop = this.scrollTop;
    }
  }

  onScroll(event) {
    this.scrollTop = event.target.scrollTop;
  }
}
