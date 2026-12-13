import {
  AfterViewChecked, AfterViewInit, ChangeDetectorRef, Component, ContentChildren, ElementRef, EventEmitter, Output, QueryList, Renderer2, ViewChild,
  ViewChildren,
  ChangeDetectionStrategy
} from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { reduce } from 'lodash-es';
import { TabComponent } from './tab.component';

@UntilDestroy()
@Component({
  selector: 'tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class TabsComponent implements AfterViewInit, AfterViewChecked {
  @ContentChildren(TabComponent) tabs: QueryList<TabComponent>;
  @Output() public tabSelector = new EventEmitter<TabComponent>();
  @Output() public selectedTabIndexChange = new EventEmitter<number>();

  @ViewChildren('.nav-item', { read: ElementRef }) liList: QueryList<ElementRef<HTMLLIElement>>;
  @ViewChild('navTabs', { read: ElementRef }) navTabsDiv: ElementRef<HTMLDivElement>;

  selectedTabIndex: number = -1;

  constructor(private cd: ChangeDetectorRef, private renderer: Renderer2) { }

  ngAfterViewInit(): void {
    this.tabs.changes.pipe(untilDestroyed(this)).subscribe(() => this.tabsListChanged());
    this.tabsListChanged();
    this.checkScroll();


    // $(window).on('resize', function (e) {
    //   reAdjust();
    // });
  }

  public selectTab(selectedTab: TabComponent) {
    if (!selectedTab || selectedTab.disabled) {
      return;
    }
    this.tabs.toArray().forEach((tab) => tab.active = tab === selectedTab);
    this.tabSelector.emit(selectedTab);
    const idx = this.tabs.toArray().indexOf(selectedTab);
    this.selectedTabIndex = idx;
    this.selectedTabIndexChange.emit(idx);
    selectedTab.selected.emit();
  }

  public selectTabByIndex(index: number) {
    const _tabs = this.tabs.toArray();
    const count = _tabs.length;

    if (index > count - 1 || index < 0) {
      return;
    }

    for (let i = 0; i < count; i++) {
      _tabs[i].active = (i === index);
      if (_tabs[i].active) {
        this.tabSelector.emit(_tabs[i]);
        this.selectedTabIndexChange.emit(i);
      }
    }
  }

  public trackByFn(index: number) {
    return index;
  }

  tabsListChanged(): void {
    const activeTabIdx = this.tabs.toArray().findIndex((tab) => tab.active);
    if (!~activeTabIdx) {
      if (this.tabs.length) {
        this.selectTabByIndex(0);
        this.tabs.first.cd.detectChanges(); // TODO: treba este poskusat, nejde to teraz, nemam test data
        this.cd.detectChanges();
      } else {
        this.selectedTabIndex = -1;
        this.selectedTabIndexChange.emit(-1);
      }
    } else if (activeTabIdx != this.selectedTabIndex) { // some tabs may have been removed
      this.selectedTabIndex = activeTabIdx;
      this.selectedTabIndexChange.emit(activeTabIdx);
    }
  }

  public scrollerRight = false;
  public scrollerLeft = false;

  public checkScroll() {
    this.scrollerRight = this.hasHidden && this.navTabsDiv.nativeElement.scrollLeft < (this.widthOfList - this.navTabsWidth);
    this.scrollerLeft = this.hasHidden && this.navTabsDiv.nativeElement.scrollLeft > 0;
  }

  public scrollerRightClick() {
    this.navTabsDiv.nativeElement.scrollLeft += (this.navTabsWidth / 2);
    //this.checkScroll();
  }

  public scrollerLeftClick() {
    this.navTabsDiv.nativeElement.scrollLeft -= (this.navTabsWidth / 2);
    //this.checkScroll();
  }

  private get hasHidden() {
    return this.widthOfList > this.navTabsWidth;
  }

  private get widthOfList() {
    return reduce(this.navTabsDiv.nativeElement.children, (l, elem) => l + (elem as HTMLLIElement).offsetWidth, 0);
  }

  private get navTabsWidth() {
    return this.navTabsDiv.nativeElement.offsetWidth;
  }

  restoreScroll = true; // see TabComponent (here always on, seems to be working correctly)
  navTabsDivScroll: number;
  ngAfterViewChecked(): void {
    if (this.restoreScroll && this.navTabsDiv.nativeElement.scrollLeft != this.navTabsDivScroll && this.navTabsDivScroll != null) {
      this.renderer.setStyle(this.navTabsDiv.nativeElement, 'scroll-behavior', 'initial');
      this.navTabsDiv.nativeElement.scrollLeft = this.navTabsDivScroll;
      this.renderer.setStyle(this.navTabsDiv.nativeElement, 'scroll-behavior', 'smooth');
    }
  }

  onScroll(event) {
    this.checkScroll();
    this.navTabsDivScroll = event.target.scrollLeft;
  }

}










