import { Injectable, inject } from '@angular/core';

import { CanDeactivateFn, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { DialogService } from '../services';
import { ICheckDirty } from './check-dirty';

export const SKIP_DIRTY_CHECK_STATE = { skipDirtyCheck: true };

@Injectable({ providedIn: 'root' })
class CanDeactivateGuardService { // this used to be guard service in older angular version (before 15/16)
  constructor(
    private dialogService: DialogService
  ) { }
  public canDeactivate(component: ICheckDirty) {
    if (component?.isDirty) {
      return firstValueFrom(this.dialogService.question({
        titleCode: 'warning',
        messageCode: 'msgUnsavedChangesHtml',
        isHtmlMessage: true,
        confirmPrimary: false,
        confirmCode: 'leavePage',
        discardCode: 'stayOnPage',
        titleColor: 'danger'
      }));
    }
    return true;
  }
}

export const canDeactivateFn: CanDeactivateFn<ICheckDirty> = (component, currentRoute, currentState, nextState) => {
  const currNav = inject(Router).getCurrentNavigation();
  if (currNav.extras.state?.skipDirtyCheck) {
    return true;
  }
  return inject(CanDeactivateGuardService).canDeactivate(component);
};
