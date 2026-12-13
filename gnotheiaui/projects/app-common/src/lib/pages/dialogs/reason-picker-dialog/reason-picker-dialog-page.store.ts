import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IPageState } from '@gdf/ng-base/store/interfaces';
import { PageStore } from '@gdf/ng-base/store/page.store';
import { Uri } from '@gjax/uri';
import { firstValueFrom } from 'rxjs';

// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash

export interface HitlReasonItem {
  code: string;
  name: string;
  hitlReasonGroup?: { name: string };
}

export interface HitlReasonGroup {
  label: string;
  items: HitlReasonItem[];
}

export type ReasonPickerDialogQueryParams = {
  data: { selected: string[] };
}

// Shared grouping of HITL reasons by hitlReasonGroup.name — used by the reason picker dialog and by
// the poly-context detail reason filter dropdown. Group order follows the prototype
// (Documents, Rules, Data and context, Output, Other), unknown groups keep backend order at the end.
// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/qwen3.8-flash-next
const PROTOTYPE_GROUP_ORDER = ['documents', 'rules', 'data and context', 'output', 'other'];

export function groupReasonsByGroup(reasons: HitlReasonItem[]): HitlReasonGroup[] {
  const groups: HitlReasonGroup[] = [];
  const byLabel = new Map<string, HitlReasonGroup>();
  for (const item of reasons ?? []) {
    const label = item?.hitlReasonGroup?.name || '';
    let group = byLabel.get(label);
    if (!group) {
      group = { label, items: [] };
      byLabel.set(label, group);
      groups.push(group);
    }
    group.items.push(item);
  }
  const rank = (g: HitlReasonGroup) => {
    const idx = PROTOTYPE_GROUP_ORDER.indexOf(g.label.toLowerCase());
    return idx === -1 ? PROTOTYPE_GROUP_ORDER.length : idx;
  };
  return [...groups].sort((a, b) => rank(a) - rank(b));
}

export interface ReasonPickerDialogPageState extends IPageState<any, ReasonPickerDialogQueryParams> {
  data: { selected: string[] };
  groups: HitlReasonGroup[];
}

// Select feedback reasons dialog — HITL comment form; reasons fetched from /poly-context/hitl-reason/ and grouped by hitlReasonGroup.name
// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
@Injectable()
export class ReasonPickerDialogPageStore extends PageStore<ReasonPickerDialogPageState> {

  private http = inject(HttpClient);

  constructor() {
    super((defaultState) => ({ ...defaultState, data: { selected: [] }, groups: [] }));
  }

  protected async initPage(): Promise<any> {
    const reasons = await firstValueFrom(this.http.get<HitlReasonItem[]>(Uri.resolveSvcCtx('/poly-context/hitl-reason/')));
    this.patchState({ groups: groupReasonsByGroup(reasons) });
  }

}