import { setImmutable } from './set-immutable';

export interface IFormValueChange {
  newValues: { [key: string]: any };
  oldValues: { [key: string]: any };
  isChange: boolean;
  changedPaths?: { [key: string]: boolean };
  path?: string;
}

export interface IFormValueChangeActionPayload extends IFormValueChange {
  formName: string; path: string;
}

export function updateState(state: any, payload: IFormValueChangeActionPayload, patchValues?: { [key: string]: any }, emptyStringAsNull?: boolean) {
  const { path, newValues } = payload;
  return Object.entries({
    ...newValues,
    ...patchValues
  }).reduce((_state, [key, val]) => setImmutable(_state, path ? [path, key].join('.') : key, val === '' && emptyStringAsNull ? null : val), state);
}
