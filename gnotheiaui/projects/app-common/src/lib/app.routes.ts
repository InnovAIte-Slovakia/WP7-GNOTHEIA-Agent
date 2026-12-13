/* eslint-disable max-len */
// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
import { LoadChildren, Route } from '@angular/router';
import { canDeactivateFn } from '@gjax/ng-core/router/can-deactivate-guard';
import { authBlCanActivateFn } from './services/guards/auth-bl-guard.service';
import { authCanActivateFn } from './services/guards/auth-guard.service';

type RouteDef = [string, LoadChildren, Route?];

const toRoute: (def: RouteDef) => Route = ([path, loadChildren, route]) => ({ ...route, path, loadChildren, canDeactivate: [canDeactivateFn] });
const ALLOW_CACHE_DATA = { allowCache: true };
// const ALLOW_CACHE_DATA_DETAIL = { allowCache: true, useResolvedPath: true, cacheQueue: 'DETAIL' };

export const AUTH_REDIRECT_ROUTE: Route = { path: 'auth', canActivate: [authCanActivateFn], children: [] };

export const NOT_FOUND_ROUTE: Route = {
  path: '**',
  loadChildren: () => import('./pages/core/not-found/not-found-page.module').then((m) => m.NotFoundPageModule)
};

export const ROOT_ROUTE: Route = { path: '', canActivate: [authBlCanActivateFn], loadChildren: () => import('./pages/home/home-page.module').then((m) => m.HomePageModule) };

const PUBLIC_PAGES: RouteDef[] = [
  ['env-load-error', () => import('./pages/core/env-load-error/env-load-error-page.module').then((m) => m.EnvLoadErrorPageModule)],
  ['logout', () => import('./pages/core/logout/logout-page.module').then((m) => m.LogoutPageModule)],
  ['login-error', () => import('./pages/core/login-error/login-error-page.module').then((m) => m.LoginErrorPageModule)],
];

const CORE_PAGES: RouteDef[] = [
];

const DIALOG_PAGES: RouteDef[] = [
  ['dialog/doc-preview-dialog', () => import('./pages/dialogs/doc-preview-dialog/doc-preview-dialog-page.module').then((m) => m.DocPreviewDialogPageModule)],
  ['dialog/eval-report-dialog', () => import('./pages/dialogs/eval-report-dialog/eval-report-dialog-page.module').then((m) => m.EvalReportDialogPageModule)],
  ['dialog/explain-request-dialog', () => import('./pages/dialogs/explain-request-dialog/explain-request-dialog-page.module').then((m) => m.ExplainRequestDialogPageModule)],
  ['dialog/model-env-dialog', () => import('./pages/dialogs/model-env-dialog/model-env-dialog-page.module').then((m) => m.ModelEnvDialogPageModule)],
  ['dialog/reason-picker-dialog', () => import('./pages/dialogs/reason-picker-dialog/reason-picker-dialog-page.module').then((m) => m.ReasonPickerDialogPageModule)],
  ['dialog/text-input-dialog', () => import('./pages/dialogs/text-input-dialog/text-input-dialog-page.module').then((m) => m.TextInputDialogPageModule)],
];

const ENUM_PAGES: RouteDef[] = [
  ['enum/product', () => import('./pages/enum/enum-product/enum-product-page.module').then((m) => m.EnumProductPageModule)],
  ['enum/coverage', () => import('./pages/enum/enum-coverage/enum-coverage-page.module').then((m) => m.EnumCoveragePageModule)],
  ['enum/subject', () => import('./pages/enum/enum-subject/enum-subject-page.module').then((m) => m.EnumSubjectPageModule)],
  ['enum/risk', () => import('./pages/enum/enum-risk/enum-risk-page.module').then((m) => m.EnumRiskPageModule)],
  ['enum/risk-group', () => import('./pages/enum/enum-risk-group/enum-risk-group-page.module').then((m) => m.EnumRiskGroupPageModule)],
];

const POLY_CONTEXT_PAGES: RouteDef[] = [
  ['poly-context/:claimId/detail', () => import('./pages/poly-context/poly-context-detail/poly-context-detail-page.module').then((m) => m.PolyContextDetailPageModule)],
  ['poly-context/:claimId/:version/detail', () => import('./pages/poly-context/poly-context-detail/poly-context-detail-page.module').then((m) => m.PolyContextDetailPageModule)],

];

const RULE_PAGES: RouteDef[] = [
  ['rule/search', () => import('./pages/rule/rule-search/rule-search-page.module').then((m) => m.RuleSearchPageModule), { data: ALLOW_CACHE_DATA }],
  ['rule/create', () => import('./pages/rule/rule-detail/rule-detail-page.module').then((m) => m.RuleDetailPageModule)],
  ['rule/:code/detail', () => import('./pages/rule/rule-detail/rule-detail-page.module').then((m) => m.RuleDetailPageModule)],
];

const HITL_REASON_PAGES: RouteDef[] = [
  ['hitl-reason/search', () => import('./pages/hitl-reason/hitl-reason-search/hitl-reason-search-page.module').then((m) => m.HitlReasonSearchPageModule), { data: ALLOW_CACHE_DATA }],
  ['hitl-reason/create', () => import('./pages/hitl-reason/hitl-reason-detail/hitl-reason-detail-page.module').then((m) => m.HitlReasonDetailPageModule)],
  ['hitl-reason/:code/detail', () => import('./pages/hitl-reason/hitl-reason-detail/hitl-reason-detail-page.module').then((m) => m.HitlReasonDetailPageModule)],
];

const EXPLAINABILITY_PAGES: RouteDef[] = [
  ['explainability/search', () => import('./pages/explainability/explainability-search/explainability-search-page.module').then((m) => m.ExplainabilitySearchPageModule), { data: ALLOW_CACHE_DATA }],
  ['explainability/create', () => import('./pages/explainability/explainability-detail/explainability-detail-page.module').then((m) => m.ExplainabilityDetailPageModule)],
  ['explainability/:code/detail', () => import('./pages/explainability/explainability-detail/explainability-detail-page.module').then((m) => m.ExplainabilityDetailPageModule)],
];

export const MAIN_ROUTES = [
  ROOT_ROUTE,

  ...CORE_PAGES.map(toRoute),
  ...DIALOG_PAGES.map(toRoute),
  ...ENUM_PAGES.map(toRoute),
  ...POLY_CONTEXT_PAGES.map(toRoute),
  ...RULE_PAGES.map(toRoute),
  ...HITL_REASON_PAGES.map(toRoute),
  ...EXPLAINABILITY_PAGES.map(toRoute),
];

export const PUBLIC_ROUTES = [
  ...PUBLIC_PAGES.map(toRoute),
];




