import { IEnumConfigServerSearch } from '@gdf/ng-base/directives/enum-server-search.directive';
import { IEnumConfig, IEnumConfigItem } from '@gdf/ng-base/services/enum.service';
import { Uri } from '@gjax/uri';
import { VERSIONED_ENUMS } from './enum.config-data';

export interface AppEnumConfigItem extends IEnumConfigItem {
  isVersioned?: boolean; // will append /current/ to path
}

export const enumConfig: IEnumConfig<AppEnumConfigItem> = {
  // stat: {
  //   query: 'select(kod,nazov,idStat)&eq(anoPlatny,true)',
  //   onDataLoad: (data) => [
  //     data.find(({ kod }) => kod == 'SK'),
  //     data.find(({ kod }) => kod == 'CZ'),
  //     ...data.filter(({ kod }) => kod != 'SK' && kod != 'CZ')
  //   ]
  // },
  // documentType: {
  //   name: 'document-type',
  //   onUrl: () => Uri.resolveSvcCtx('/portal/enum/document-type/?eq(generated,false)'),
  //   onDataLoad: (data) => data.map((d) => ({ ...d, _extensions: d.extensions.map((e) => `.${e}`).join(',') }))
  // },
  polyContextDocFile: {
    onUrl: () => Uri.resolveSvcCtx('/poly-context/doc-file/'),
  },
  polyContextEvalStatus: {
    onUrl: () => Uri.resolveSvcCtx('/poly-context/eval-status/'),
  },
  polyContextEvalType: {
    onUrl: () => Uri.resolveSvcCtx('/poly-context/eval-type/'),
  },
  polyContextPolyContextState: {
    onUrl: () => Uri.resolveSvcCtx('/poly-context/poly-context-state/'),
  },
  polyContextSourceChannel: {
    onUrl: () => Uri.resolveSvcCtx('/poly-context/source-channel/'),
  },
  polyContextVersionState: {
    onUrl: () => Uri.resolveSvcCtx('/poly-context/version-state/'),
  },
  promptActivity: {
    onUrl: () => Uri.resolveSvcCtx('/prompt/activity/'),
  },
  promptTemplateState: {
    onUrl: () => Uri.resolveSvcCtx('/prompt/template-state/'),
  },
  ruleGate: {
    onUrl: () => Uri.resolveSvcCtx('/rule/gate/'),
  },
  ruleSbvrRuleState: {
    onUrl: () => Uri.resolveSvcCtx('/rule/sbvr-rule-state/'),
  },
  ruleSourceDoc: {
    onUrl: () => Uri.resolveSvcCtx('/rule/source-doc/'),
  },
  insuranceProduct: {
    onUrl: () => Uri.resolveSvcCtx('/insurance/product/?ne(disabled,true)'),
  },
  insuranceCoverage: {
    onUrl: () => Uri.resolveSvcCtx('/insurance/coverage/?ne(disabled,true)'),
  },
  insuranceSubject: {
    onUrl: () => Uri.resolveSvcCtx('/insurance/subject/?ne(disabled,true)'),
  },
  insuranceRisk: {
    onUrl: () => Uri.resolveSvcCtx('/insurance/risk/?ne(disabled,true)'),
  },
  insuranceRiskGroup: {
    onUrl: () => Uri.resolveSvcCtx('/insurance/risk-group/?ne(disabled,true)'),
  },
  polyContextHitlReason: {
    onUrl: () => Uri.resolveSvcCtx('/poly-context/hitl-reason/'),
  },
  polyContextHitlReasonGroup: {
    onUrl: () => Uri.resolveSvcCtx('/poly-context/hitl-reason-group/'),
  },
  polyContextHitlReasonState: {
    onUrl: () => Uri.resolveSvcCtx('/poly-context/hitl-reason-state/'),
  },
  polyContextExplainRequestState: {
    onUrl: () => Uri.resolveSvcCtx('/poly-context/explain-request-state/'),
  },
};

Object.entries(enumConfig).forEach(([key, item]) => {
  if (!item.name) {
    item.name = key.toLocaleLowerCase();
  }
  if (VERSIONED_ENUMS.includes(item.name)) {
    item.isVersioned = true;
    item.query = '';// AR temporary fix, efault select() rql query currently does not work on BL
  }
});

export const enumConfigServerSearch: IEnumConfigServerSearch = {

};



