import { untilDestroyed } from '@ngneat/until-destroy';
import { combineLatest, distinctUntilChanged, map, of } from 'rxjs';
import { ExplainabilityDetailPageComponent } from '../explainability-detail/explainability-detail-page.component';

export function getFieldsConfig(page: ExplainabilityDetailPageComponent) {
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
    'hidden-edit': () =>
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
    'hidden-cancelReason': () =>
      combineLatest([
        page.store.select(({ form }) => form?.workflow?.state?.code),
      ])
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map(([workflowState]) => {
            const value = !(workflowState === 'canceled');
            return value;
          })
        ),
    'hidden-chooseStartExplanation': () =>
      combineLatest([
        page.store.select(({ form }) => form?.workflow?.state?.code),
        of(page.store.envInfo.hasRole('explainanalyst')),
      ])
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map(([workflowState, hasRole]) => {
            const value = !(workflowState === 'initial' && hasRole);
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


