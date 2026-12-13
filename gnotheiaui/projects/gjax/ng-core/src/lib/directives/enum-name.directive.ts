// Generated/modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash
import { HttpContext } from '@angular/common/http';
import { ChangeDetectorRef, Directive, Host, Inject, InjectionToken, Input, OnDestroy, Optional, SimpleChange } from '@angular/core';
import { outputToObservable } from '@angular/core/rxjs-interop';
import { NgSelectAutoGrowDirective } from '@gjax/ng-core/directives/ng-select-auto-grow.directive';
import { NgSelectComponent } from '@ng-select/ng-select';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { isEqual } from 'lodash-es';
import { Subject, Subscription } from 'rxjs';
import { catchError, delay, distinctUntilChanged, filter, map, startWith, switchMap, tap } from 'rxjs/operators';
import { EnumService } from '../services';


/**
 * Defaults for `EnumNameDirective`, configurable through `ENUM_NAME_CONFIG`.
 */
export interface EnumNameConfig {
  /** Default `HttpClient` request options applied to every enum request. */
  requestOptions?: Record<string, any>;
}

/**
 * Optional configuration for `EnumNameDirective`. Defaults to an empty object, so existing usage
 * keeps its behaviour. Per-usage `enumUrlOpts.requestOptions` takes precedence; `HttpContext`
 * values from both are merged (per-usage wins).
 */
export const ENUM_NAME_CONFIG = new InjectionToken<EnumNameConfig>('enum-name-config', {
  providedIn: 'root',
  factory: () => ({})
});

/**
 * Directive for <ng-select> which allows to load items from EnumSerice
 */
@UntilDestroy()
@Directive({
  selector: '[enumName]',
  standalone: false
})
export class EnumNameDirective implements OnDestroy {

  @Input()
  public enumName: string;

  @Input()
  public enumUrlOpts: any; // TODO: changing this will not clear items currently

  @Input()
  public filter: (item: any) => boolean;

  private sub: Subscription;

  private set loading(loading: boolean) {
    this.ngSelect.loading.set(loading);
    this.cd.markForCheck();
  }

  private opened$ = new Subject<void>();

  constructor(
    @Host() private ngSelect: NgSelectComponent,
    @Host() @Optional() private ngSelectAutoGrow: NgSelectAutoGrowDirective,
    private enumService: EnumService,
    private cd: ChangeDetectorRef,
    @Inject(ENUM_NAME_CONFIG) private config: EnumNameConfig
  ) {
    ngSelect.items.set([]); // otherwise it changes bindLabel to 'label'
    outputToObservable(ngSelect.openEvent).subscribe(() => this.hOpen());

    // we need to override this, otherwise dropdown is not open if 'hideSelected:true'
    Object.defineProperty(ngSelect.itemsList, 'noItemsToSelect', {
      value: false
    });

    // AR: co chcelo byt toto?
    // (ngSelect.itemsList as any).setItemsOrig = ngSelect.itemsList.setItems;
    // ngSelect.itemsList.setItems = this.ngSelectSetItems;

    this.opened$.pipe(
      filter(() => !!this.enumName),
      tap(() => this.loading = true),
      delay(100), // https://github.com/ng-select/ng-select/issues/2521
      switchMap(() => this.enumService.getEnum(this.enumName, this.enumUrlOptsWithDefaults()).pipe(
        catchError((e) => this.handleError(e)) // handle error in switch map, so upper observable does not end
      )),
      map((items) => this.filter ? items.filter(this.filter) : items),
      tap(() => this.loading = false),
      distinctUntilChanged((x, y) => isEqual(x, y)),
      startWith([]),
      untilDestroyed(this),
    ).subscribe((items) => this.setItems(items));
  }

  private enumUrlOptsWithDefaults(): any {
    const requestOptions = this.mergeRequestOptions(this.config?.requestOptions, this.enumUrlOpts?.requestOptions);
    return requestOptions ? { ...this.enumUrlOpts, requestOptions } : this.enumUrlOpts;
  }

  private mergeRequestOptions(defaults?: Record<string, any>, overrides?: Record<string, any>): Record<string, any> | undefined {
    if (!defaults && !overrides) { return undefined; }

    const merged: Record<string, any> = { ...defaults, ...overrides };
    const context = new HttpContext();
    let hasContext = false;
    for (const options of [defaults, overrides]) {
      const source = options?.context;
      if (source instanceof HttpContext) {
        hasContext = true;
        for (const token of source.keys()) {
          context.set(token, source.get(token));
        }
      }
    }
    if (hasContext) {
      merged.context = context;
    }
    return merged;
  }


  private handleError(e) {
    this.loading = false;
    window.onerror(null, null, null, null, e);
    return [];
  }

  // private ngSelectSetItems(this: ItemsList & { setItemsOrig: ItemsList['setItems'] }, items) {

  //   const selectedItems = this.selectedItems;
  //   this.setItemsOrig(items);

  //   // accesing private prop
  //   (this as any)._filteredItems = this.items.reduce((result, o) => {
  //     const found = selectedItems.find((so) => so.value === o.value);
  //     if (!found) { result.push(o); }
  //     o.selected = !!found;
  //     return result;
  //   }, []);
  // }

  public ngOnDestroy() {
    this.sub && this.sub.unsubscribe();
  }

  /**
   * Re-triggers loading of enum items (re-applies the current `filter` input).
   */
  public reload() {
    this.opened$.next();
  }

  private hOpen() {
    this.opened$.next();
  }

  private setItems(items) {
    if (this.ngSelect.items() === items) { // do not set items if not chagned
      return /*undefined*/;
    }
    this.ngSelect.items.set(items);
    this.ngSelect.ngOnChanges({ items: new SimpleChange(null, items, true) }); // TODO: better way??
    // ng-select v24 feature-detect — private _updateItems() may be gone; public adjustPosition() is the supported substitute (ensures correct position after loading items)
    const ngPanel = this.ngSelect.dropdownPanel as any;
    const panelValue = typeof ngPanel === 'function' ? ngPanel() : ngPanel;
    if (typeof panelValue?._updateItems === 'function') {
      panelValue._updateItems(true);
    } else if (typeof panelValue?.adjustPosition === 'function') {
      panelValue.adjustPosition();
    }
    if (this.ngSelectAutoGrow) {
      this.ngSelectAutoGrow.items = items;
      this.ngSelectAutoGrow.ngOnChanges({ items: new SimpleChange(null, items, false) });
    }
    this.cd.markForCheck();
  }



}
