// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { CellClassParams, GridOptions } from 'ag-grid-community';
import { ExtraModuleInjector } from '@gjax/ng-core';
import { TranslateService } from '@gjax/ng-translate';
import dayjs from 'dayjs';
import { isBoolean, isNumber, isObjectLike } from 'lodash-es';
import { DATETIME_DISPLAY_FORMAT, DATETIME_MODEL_FORMAT, DATE_DISPLAY_FORMAT, DATE_MODEL_FORMAT, INFINITY_DATE } from './consts';

let _i18n: TranslateService;
const i18n = () => _i18n || (_i18n = ExtraModuleInjector.get(TranslateService));

export const changeCellClass = (customField?, additionalClass?) => ({ data: { _meta }, colDef: { field } }: CellClassParams) =>
  _meta?.modified && (customField || field) in _meta.modified ? `cell-is-change ${additionalClass || ''}` : additionalClass;

export const changeCellClassMulti = (fields: string[]) => ({ data: { _meta } }: CellClassParams) =>
  _meta?.modified && fields.some((field) => field in _meta.modified) ? 'cell-is-change' : null;

export const changeTooltipValueGetter = (customField?) => ({ data: { _meta }, colDef: { field } }: any) =>
  _meta?.modified && (customField || field) in _meta.modified ? formatOldVal(_meta.modified[customField || field]) : null;

export const changeGridOptions: GridOptions = {
  getRowClass: ({ data: { _meta } }) => _meta?.isNew ? 'row-change-new' : _meta?.deleted ? 'row-change-deleted' : null
};

export const changeGridOptions2: GridOptions = { // all row marked as changed
  getRowClass: ({ data: { _meta } }) => _meta?.isNew ? 'row-change-new' : _meta?.deleted ? 'row-change-deleted' : _meta?.modified ? 'row-change-modified' : null
};

export const showDiffHeaders = { 'X-Show-Diff': 'true' };


export function formatOldVal(val) {
  return i18n().translate('previousValue', formatOldValInternal(val));
}

function formatOldValInternal(val) { // TODO add more formats if needed
  let d: dayjs.Dayjs;
  if (val == null) {
    return '-';
  }
  if (isNumber(val)) {
    return i18n().format(val, 'number');
  }
  if (isBoolean(val)) {
    return i18n().format(val, 'boolean');
  }
  if (isObjectLike(val) && (val.nazov || val.name)) {
    return val.nazov || val.name;
  }
  if ((d = dayjs(val, DATE_MODEL_FORMAT, true)).isValid()) {
    return val == INFINITY_DATE ? '-' : d.format(DATE_DISPLAY_FORMAT);
  }
  if ((d = dayjs(val, DATETIME_MODEL_FORMAT, true)).isValid()) {
    return d.format(DATETIME_DISPLAY_FORMAT);
  }
  return val.toString(); // TODO: some other types may fall here as well/
}
