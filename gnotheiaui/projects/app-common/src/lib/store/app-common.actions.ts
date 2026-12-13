import { GdfBaseCofing } from '@gdf/ng-base/app-config';
import { IEnvInfo } from '@gjax/ng-core';
import { createAction } from '@ngrx/store';

export const APP_BLOCK_GUI = createAction('APP_BLOCK_GUI', (id: string, httpMethod: string, url?: string) => ({ id, httpMethod, url }));
export const APP_UNBLOCK_GUI = createAction('APP_UNBLOCK_GUI', (id: string) => ({ id }));
export const APP_TOGGLE_NAVBAR = createAction('APP_TOGGLE_NAVBAR');
export const APP_ENV_INFO_LOADED = createAction('APP_ENV_INFO_LOADED', (envInfo: IEnvInfo) => ({ envInfo }));
export const APP_HEARTHBEAT_TICK = createAction('APP_HEARTHBEAT_TICK', (seconds: number) => ({ seconds }));
export const APP_CHANGE_LANGUAGE = createAction('APP_CHANGE_LANGUAGE', (lang: string, config: GdfBaseCofing) => ({ lang, config }));
export const APP_SET_LAST_TITLE_IN_BREADCRUMBS = createAction('APP_SET_LAST_TITLE_IN_BREADCRUMBS', (text: string) => ({ text }));
export const APP_MAIN_MENU_CLICK = createAction('APP_MAIN_MENU_CLICK', ({ expandedFields, selectedItem }) => ({ expandedFields, selectedItem }));
export const APP_UPDATE_LOCATION = createAction('APP_UPDATE_LOCATION', (location: string) => ({ location }));
