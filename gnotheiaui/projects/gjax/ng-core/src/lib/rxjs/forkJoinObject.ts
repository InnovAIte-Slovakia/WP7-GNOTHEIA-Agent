import { Observable, ObservableInput, forkJoin } from 'rxjs';
import { map } from 'rxjs/operators';

export function forkJoinObject<T>(sources: { [key: string]: ObservableInput<T> }): Observable<{ [key: string]: T }> {
  const entries = Object.entries(sources);

  return forkJoin(entries.map(([key, value]) => value)).pipe(
    map((arr) => arr.reduce<{ [key: string]: T }>((obj, val, idx) => ({ ...obj, [entries[idx][0]]: val }), {}))
  );
}
