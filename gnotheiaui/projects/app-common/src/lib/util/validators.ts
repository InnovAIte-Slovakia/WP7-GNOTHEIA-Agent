import dayjs from 'dayjs';

export function validateMinOneItem(data: any[], errFn: () => any) {
  const isValid = Boolean(data.length);
  if (!isValid) {
    errFn();
  }
  return isValid;
}

export function validateUniqueItems(data: any[], uniqueFn: (item) => any, errFn: (item) => any) {
  if (!data) return true;
  const unique = Object.create(null);
  const isValid = data.every((item) => {
    const uniqueProp = uniqueFn ? uniqueFn(item) : item;
    if (uniqueProp != null && (uniqueProp in unique)) {
      errFn(item);
      return false;
    }
    return (unique[uniqueProp] = true);
  });
  return isValid;
}

export function validateMaxItems(data: any[], maxItemsCount: number) {
  const isValid = data.length <= maxItemsCount;
  return isValid;
}

export function validateDeductionDefinitionType(data: any[], errFn: (item) => any) {
  const lastRank = Math.max(...data.map((i) => i.rank));
  const nonLastRanks = data.filter((item) => item.rank < lastRank);
  const isValid = nonLastRanks.every((item) => {
    const isValidItem = item.deductionDefinitionType?.code === 'percentage';
    if (!isValidItem) {
      errFn(item);
    }
    return isValidItem;
  });
  return isValid;
}

export function validateLayersAmountsMatch(data: any[], cessionType: string, errFn: (item) => any) {
  if (cessionType !== 'OTNONPROP') {
    return true;
  }
  const layers = data.concat().sort((a, b) => a.order - b.order);
  const isValid = layers.every((layer, idx) => {
    const isValidItem = !idx || (layer.priority === layers[idx - 1].limit);
    if (!isValidItem) {
      errFn(layer);
    }
    return isValidItem;
  });
  return isValid;
}

export function validateOnlyOneLayerType(data: any[], cessionType: string, errFn: () => any) {
  if (cessionType !== 'OTNONPROP') {
    return true;
  }
  const layers = data.flatMap((i) => i.layers);
  const RISKXL = layers.filter((i) => i.type?.code === 'RISKXL');
  const AGGXL = layers.filter((i) => i.type?.code === 'AGGXL');
  const EVENTXL = layers.filter((i) => i.type?.code === 'EVENTXL');
  const isValid = (AGGXL.length || RISKXL.length) && EVENTXL.length;
  if (!isValid) {
    errFn();
  }
  return isValid;
}

export function validateMinimumOneRIGRequired(data: any[], errFn: (items) => any) {
  const notValid = data.filter((item) => !item.groups?.length)
    .map((i) => i.name);
  const isValid = !notValid.length;
  if (!isValid) {
    errFn(notValid.join(', '));
  }
  return isValid;
}

export function validateShareSum(data: any[], errFn: (sum) => any) {
  const sum = data.reduce((acc, i) => acc += i.share * 100, 0) / 100;
  const isValid = sum <= 1;
  if (!isValid) {
    errFn(sum);
  }
  return isValid;
}

export function validateEffectiveDate(data: any[], contractPeriodFrom: string, errFn: (item) => any) {
  return data.every((item) => {
    const effectiveFrom = item?.effective?.from;
    if (!effectiveFrom) {
      return true;
    }
    const isValid = dayjs(effectiveFrom).isSameOrAfter(contractPeriodFrom);
    if (!isValid) {
      errFn(item);
    }
    return isValid;
  });
}
