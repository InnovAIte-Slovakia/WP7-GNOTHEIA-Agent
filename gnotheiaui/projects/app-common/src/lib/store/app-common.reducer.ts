/* eslint-disable arrow-body-style */
import { IEnvInfo } from '@gjax/ng-core';
import { Action, createFeatureSelector, createReducer, createSelector, on } from '@ngrx/store';
import {
  APP_BLOCK_GUI, APP_CHANGE_LANGUAGE, APP_ENV_INFO_LOADED, APP_HEARTHBEAT_TICK, APP_MAIN_MENU_CLICK, APP_SET_LAST_TITLE_IN_BREADCRUMBS,
  APP_TOGGLE_NAVBAR, APP_UNBLOCK_GUI, APP_UPDATE_LOCATION
} from './app-common.actions';

export interface AppCommonState {
  appCommon?: any;
  envInfo?: IEnvInfo;
  navbarExpanded: boolean;
  breadcrumbs?: any;
  supportedLanguages?: any;
  currentLang?: string;
  remainingSessionSeconds?: number;
  guiBlocking: { blocking: string[], loading: string[] };
  mainMenu: { expandedFields, selectedItem };
}

export interface AppState {
  appCommon: AppCommonState
}

export interface MainMenuItem {
  name: string;
  url: string;
}

const reducer = createReducer(null as AppCommonState,
  on(APP_BLOCK_GUI, (state, { id }) => {
    const { guiBlocking: { loading, blocking } } = state;
    return {
      ...state,
      // if some whitelist of non blocking/loading should be implemented, this is the correct place
      // action.paylod.httpMethod and action.paylod.url may be used
      guiBlocking: { loading: loading.concat(id), blocking: blocking.concat(id) }
    };
  }),
  on(APP_UNBLOCK_GUI, (state, { id }) => {
    const { guiBlocking: { loading, blocking } } = state;
    return {
      ...state,
      guiBlocking: {
        loading: loading.filter((_id) => _id !== id),
        blocking: blocking.filter((_id) => _id !== id)
      }
    };
  }),
  on(APP_TOGGLE_NAVBAR, (state) => ({ ...state, navbarExpanded: !state.navbarExpanded })),
  on(APP_ENV_INFO_LOADED, (state, { envInfo }) => {
    return ({ ...state, envInfo });
  }),
  on(APP_HEARTHBEAT_TICK, (state, { seconds }) => {
    return {
      ...state,
      remainingSessionSeconds: seconds
    };
  }),
  on(APP_CHANGE_LANGUAGE, (state, { lang, config }) => {
    // tslint:disable-next-line:no-bitwise
    if (!~config.supportedLangs.indexOf(lang)) { lang = config.defaultLang; }
    return {
      ...state,
      currentLang: lang
    };
  }),
  on(APP_SET_LAST_TITLE_IN_BREADCRUMBS, (state, { text }) => {
    return { ...state, breadcrumbs: state.breadcrumbs.slice(0, -1).concat(text) };
  }),
  on(APP_UPDATE_LOCATION, (state, { location }) => {
    return { ...state, navbarExpanded: false, breadcrumbs: location.split('?')[0].split('/').slice(1) };
  }),
  on(APP_MAIN_MENU_CLICK, (state, { expandedFields, selectedItem }) => {
    return { ...state, mainMenu: { expandedFields, selectedItem } };
  })
);

export function appCommonReducer(state: AppCommonState, action: Action): AppCommonState {
  return reducer(state, action);
}

export const PATH = 'appCommon';


export const appSelector = createFeatureSelector<AppCommonState>(PATH);
export const selectEnvInfo = createSelector(appSelector, (state) => state.envInfo);
export const selectGuiBlocking = createSelector(appSelector, (state) => state.guiBlocking);
