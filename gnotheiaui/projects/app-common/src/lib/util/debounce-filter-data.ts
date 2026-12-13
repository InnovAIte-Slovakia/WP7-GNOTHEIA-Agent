import { NgForm } from '@angular/forms';
import { deepDiff } from '@gjax/ng-core/deep-diff';
import { isEqual } from 'lodash-es';
import { Observable, debounce, distinctUntilChanged, filter, interval, map, pairwise } from 'rxjs';

const DEBOUNCE_MS = 400;

export const debounceFilterData = (formFn: () => NgForm, delayKeys: string[] = []) => (source: Observable<any>) => source.pipe(
  pairwise(),
  debounce(([prev, curr]) => interval(Object.entries(deepDiff(prev, curr, true, true) || {}).every(([k, v]) => delayKeys.includes(k) && v) ? DEBOUNCE_MS : 0)),
  filter(() => formFn()?.valid), // after debounce, so changed form validation could apply
  map(([, data]) => data),
  distinctUntilChanged((x, y) => isEqual(x, y))
);
