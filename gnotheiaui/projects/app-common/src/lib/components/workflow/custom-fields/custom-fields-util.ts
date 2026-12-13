import { HttpClient } from '@angular/common/http';
import { WndService } from '@gdf/ng-base/services/wnd.service';
import { getFractionDigits } from '@gdf/ng-base/util/number-util';
import { Uri } from '@gjax/uri';
import { firstValueFrom } from 'rxjs';

export type FollowUp = {
  infoForCaller: InfoForCaller;
}

export type InfoForCaller = {
  followUpType: string; // customFieldsRequired | commentRequired
  tabHeader: string;
  message: string;
  customFields: Record<string, CustomField>;
}

export type CustomField = {
  name: string,
  uiComponent: string;
  // integer | decimal | percentage
  // date | dateYearMonthFirstDay
  // dropDown | multiRadio | multiCheckbox
  // contactPicker | contractPicker | multiContactPicker
  type: string; // date | string | decimal
  required: boolean;
  items: any[];
  url: string;
  query: string;
  idProperty: string;
  labelProperty: string;
  prependCodeToName: boolean;
  minimum: number;
  maximum: number;
  divisibleBy: number;
  default: string | number;
  regexp: string;

  // UI extended
  prop: string;
  fractionDigits: number;
  tooltipCode: string;
  tooltipType: string;
}

export async function initCustomFields({
  customFields,
  http,
}: {
  customFields: Record<string, CustomField>;
  http: HttpClient;
}) {
  const customFieldsList: CustomField[] = [];
  const customFieldsDefaults: any = {};
  if (customFields) {
    for (const [prop, item] of Object.entries(customFields)) {
      item.prop = prop;
      if (item.default) {
        customFieldsDefaults[prop] = item.default;
      }
      if (item.divisibleBy) {
        item.fractionDigits = getFractionDigits(item.divisibleBy);
      }
      if (item.url && !/Picker$/.test(item.uiComponent)) {
        const url = Uri.appendQuery(Uri.resolveSvcCtx(item.url), item.query);
        const items = await firstValueFrom(http.get<any[]>(url));
        if (item.prependCodeToName) {
          for (const i of items) {
            const name = i[`_${item.labelProperty || 'name'}`] = i[item.labelProperty || 'name'];
            i.name = `${i[item.idProperty || 'code']} - ${name}`;
          }
        }
        item.items = items;
      }
      customFieldsList.push(item);
    }
  }
  return { customFieldsList, customFieldsDefaults };
}

export async function initFollowup({
  followUp,
  wnd,
  http,
}: {
  followUp: Record<string, FollowUp>;
  wnd: WndService;
  http: HttpClient;
}) {
  const followUpData: any = {};
  for (const [followUpProp, followUpDefinition] of Object.entries(followUp)) {
    const { infoForCaller } = followUpDefinition;
    if (infoForCaller.followUpType !== 'customFieldsRequired') {
      continue;
    }
    const { customFieldsList, customFieldsDefaults } = await initCustomFields({ customFields: infoForCaller.customFields, http });
    const data = await firstValueFrom(wnd.openModalDialog<any>('/dialog/custom-fields-dialog', {
      titleCode: infoForCaller.message,
      customFieldsList,
      customFieldsDefaults,
    }, {
      dialogHeight: 600,
      dialogWidth: 600,
    }));
    followUpData[followUpProp] = data;
  }
  return followUpData;
}
