import { mapValues } from 'lodash-es';

// this is just simple impl to simplyfy json schema, more props can be added if needed
export function transformSchema(schema): ISimpleSchema {
  return processObjectType(schema);
}

function processObjectType(objType) {
  return mapValues(objType.properties, (val, key) => ({
    required: objType.required?.includes(key),
    maxLength: val.maxLength,
    items: val.items ? processItems(val.items) : null
  }));
}

function processItems(items) {
  if (items.type == 'object' || items.type.includes?.('object')) {
    return processObjectType(items);
  }
  return null;
}

export interface ISimpleSchema {
  [key: string]: {
    required: boolean;
    maxLength?: number;
    items?: ISimpleSchema
  }
}
