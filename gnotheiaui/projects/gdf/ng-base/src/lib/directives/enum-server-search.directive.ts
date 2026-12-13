// Generated/modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash
import { HttpClient, HttpContext, HttpHeaders, HttpParams } from '@angular/common/http';
import { ChangeDetectorRef, Directive, Host, Inject, InjectionToken, Input, Optional, SimpleChange } from '@angular/core';
import { outputToObservable } from '@angular/core/rxjs-interop';
import { NgSelectAutoGrowDirective } from '@gjax/ng-core/directives/ng-select-auto-grow.directive';
import { NgSelectComponent } from '@ng-select/ng-select';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Observable, Subject, concat, from, merge, of } from 'rxjs';
import { catchError, debounceTime, delay, distinctUntilChanged, filter, map, switchMap, tap } from 'rxjs/operators';
import { ErrorService } from '../services/error.service';

export interface IEnumConfigServerSearch {
  [key: string]: (term: string, http: HttpClient, limit?: number, additionalQuery?: string, requestOptions?: GetRequestOptions) => Observable<any> | Promise<any>;
}

export const NG_ENUM_CONFIG_SERVER_SEARCH = new InjectionToken<IEnumConfigServerSearch>('app-enum-config-server-search');

export type GetRequestOptions = {
  headers?: HttpHeaders | Record<string, string | string[]>;
  context?: HttpContext;
  observe?: 'body';
  params?: HttpParams | Record<string, string | number | boolean | ReadonlyArray<string | number | boolean>>;
  reportProgress?: boolean;
  responseType?: 'json';
  withCredentials?: boolean;
  body?: any | null;
}

@UntilDestroy()
@Directive({
  selector: '[enumServerSearch]',
  standalone: false
})
export class EnumServerSearchDirective {

  @Input() public enumServerSearch: string;
  @Input() public limit: number;
  @Input() public additionalQuery: string;

  // @Input() public termLengthCustom: number; // same input as ngSelect
  @Input() public minTermLengthCustom: number = 0; //we use different one, cause otherwise we do nt get to our code

  /** optional custom search fn (not the one from config) */
  @Input() public enumServerSearchFn: (term, http: HttpClient, limit?) => Observable<any[]> | Promise<any>;

  items$: Observable<any[]>;
  typeahead$ = new Subject<string>();

  constructor(
    @Host() private ngSelect: NgSelectComponent,
    @Host() @Optional() private ngSelectAutoGrow: NgSelectAutoGrowDirective,
    private http: HttpClient,
    private errSvc: ErrorService,
    private cd: ChangeDetectorRef,
    @Inject(NG_ENUM_CONFIG_SERVER_SEARCH) private enumConfigServerSearch: IEnumConfigServerSearch) {

    ngSelect.typeahead.set(this.typeahead$);
    // https://github.com/ng-select/ng-select/issues/2179, nefunguje update modelu na pozadi
    // ngSelect.editableSearchTerm = true;

    this.items$ = concat(
      of([]), // default items
      merge(
        outputToObservable(ngSelect.openEvent).pipe(
          filter(() => !this.minTermLengthCustom && (!this.ngSelect.items().length)),
          map(() => '')
        ),
        this.typeahead$.pipe(
          map((val) => val?.trim()),
          distinctUntilChanged(),
          debounceTime(400)
        )
      ).pipe(
        tap(() => this.setLoading(true)),
        delay(100), // https://github.com/ng-select/ng-select/issues/2521
        switchMap((term) => from(this.search(term)).pipe(
          catchError((err) => {
            this.errSvc.onError(err);
            return of([]); // empty list on error
          }),
          tap(() => this.setLoading(false))
        )),
        untilDestroyed(this)
      )
    );

    this.items$
      .pipe(untilDestroyed(this))
      .subscribe((items) => this.setItems(items));
  }

  private search(term): Observable<any> | Promise<any> {

    const patter = this.minTermLengthCustom < 3
      ? `([-\\._a-zÀ-ž0-9]){${this.minTermLengthCustom}}`
      : `[-\\._a-zÀ-ž0-9]([-\\._a-zÀ-ž0-9\\s]){${this.minTermLengthCustom - 2}}[-\\._a-zÀ-ž0-9]`; // to support also eg "A B"

    if (this.minTermLengthCustom && (!term || !new RegExp(patter, 'i').test(term))) {
      return of([]);
    }

    if (this.enumServerSearchFn) { return this.enumServerSearchFn(term, this.http, this.limit); }
    const fn = this.enumConfigServerSearch[this.enumServerSearch];
    if (!fn) {
      throw new Error('unknown enumServerSearch');
    }
    return fn(term, this.http, this.limit, this.additionalQuery);
  }

  private setLoading(loading) {
    this.ngSelect.loading.set(loading);
    this.ngSelect.ngOnChanges({ loading: new SimpleChange(null, loading, true) }); // TODO: better way??
    this.cd.markForCheck();
  }

  private setItems(items) {
    if (this.ngSelect.items() === items) { // do not set items if not chagned
      return;
    }

    this.ngSelect.items.set(items);
    this.ngSelect.ngOnChanges({ items: new SimpleChange(null, items, true) }); // TODO: better way??
    // ng-select v24 feature-detect — private _updateItems() may be gone; public adjustPosition() is the supported substitute (ensures correct position after loading items)
    // dropdownPanel type changed (signal view in v24) — dual-path access covers both shapes
    const ngPanel = this.ngSelect.dropdownPanel as any;
    const panelValue = typeof ngPanel === 'function' ? ngPanel() : ngPanel;
    if (typeof panelValue?._updateItems === 'function') {
      panelValue._updateItems(true);
    } else if (typeof panelValue?.adjustPosition === 'function') {
      panelValue.adjustPosition();
    }
    this.ngSelectAutoGrow?.ngOnChanges({ items: new SimpleChange(null, items, false) });
    this.cd.markForCheck();
  }

}
