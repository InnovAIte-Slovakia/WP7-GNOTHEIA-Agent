
// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash

import { setWith } from 'lodash-es';

/** Sets value to given path of object
 * New instance will be created for every object on path (including root)
 * other object (outside of path) will be reused (by instance)
 */
export function setImmutable<T extends object>(data: T, path, value): T {
  const newData = Array.isArray(data) ? data.slice() : { ...data }; // handle root
  return setWith(newData, path, value, immuteCustomizer) as T;

  function immuteCustomizer(nsValue, key, nsObject) {
    if (nsValue == null) { return; } // return undefined, so correct {}/[] is hendled by setWith
    return Array.isArray(nsValue) ? nsValue.slice() : Object.assign({}, nsValue);
  }
}
