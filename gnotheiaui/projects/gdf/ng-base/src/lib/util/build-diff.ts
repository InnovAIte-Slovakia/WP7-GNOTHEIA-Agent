
import { isEqual, isPlainObject, transform } from 'lodash-es';

export function buildDiff(origData, data): any { // TODO: extract to som helper (or base class)
  return transform(data, (result, value, key) => {
    const origValue = origData[key];
    if (isEqual(value, origValue)) { return; }

    if (value === '' || (Array.isArray(value) && !value.length)) {
      value = null;
    } else if (isPlainObject(value) && isPlainObject(origValue)) {
      if (value.code && value.code === origValue.code) { return; } // ENUMS
      if (value.kod && value.kod === origValue.kod) { return; } // ENUMS
      value = buildDiff(origValue, value);
    }
    // if((Array.isArray(value) && (Array.isArray(origValue) && isEq)
    result[key] = value;
  });
}

export function buildDiffDeleted(items, itemsOrig, idProperty) {
  if (!items || !itemsOrig) {
    return items;
  }

  const newOrEditedItems = items.filter((item) => {
    const origItem = itemsOrig.find((item2) => item2[idProperty] === item[idProperty]);
    return !origItem || !isEqual(item, origItem);
  });

  const deletedItems = itemsOrig.reduce((arr, itemOrig) => {
    const foundItem = items.find((item) => item[idProperty] === itemOrig[idProperty]);
    if (!foundItem) {
      // arr.push({ ...itemOrig, _delete: true }); // AR: toto nemozem poslat, lebo moze to spadnut do schemy pre update
      arr.push({ [idProperty]: itemOrig[idProperty], _delete: true });
    }
    return arr;
  }, []);

  if (!newOrEditedItems.length && !deletedItems.length) {
    return undefined;
  }
  return newOrEditedItems.concat(deletedItems);
}
