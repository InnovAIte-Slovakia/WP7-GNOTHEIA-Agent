import { untilDestroyed } from '@ngneat/until-destroy';
import { combineLatest, distinctUntilChanged, map } from 'rxjs';
import { HitlReasonDetailPageComponent } from '../hitl-reason-detail/hitl-reason-detail-page.component';

export function getFieldsConfig(page: HitlReasonDetailPageComponent) {
  return {
    'disabled-editButtons': () =>
      combineLatest([
        page.store.select(({ dirty }) => dirty),
      ])
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map(([dirty]) => {
            const value = !dirty;
            return value;
          })
        ),
    'disabled-edit': () =>
      combineLatest([
        page.store.select(({ form }) => form?._meta?.uiFunctions?.edit),
      ])
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map(([edit]) => {
            const value = !(edit);
            return value;
          })
        ),
    'disabled-readonly': () =>
      combineLatest([
        page.store.select(({ readonly }) => readonly),
      ])
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map(([readonly]) => {
            const value = Boolean(readonly);
            return value;
          })
        ),
    'disabled-notCreate': () =>
      combineLatest([
        page.store.select(({ readonly }) => readonly),
        page.store.select(({ isCreate }) => isCreate),
      ])
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map(([readonly, isCreate]) => {
            const value = Boolean(readonly || !isCreate);
            return value;
          })
        ),
  };
}


