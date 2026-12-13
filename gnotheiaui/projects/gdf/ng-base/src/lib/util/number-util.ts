export function getFractionDigits(num) { // borrowed from json-schema-validation.interceptor
  let fractionDigits = 0;
  if (isNaN(num)) return fractionDigits;

  if (typeof num !== 'number') {
    num = Number(num);
  }

  const numStr = num.toString();
  const isExp = /e-/.test(numStr); // (0.0000001 and lower).toString() === '1e-7'
  const decimalParts = numStr.split(isExp ? 'e-' : '.');

  if (decimalParts.length === 2) {
    fractionDigits += isExp ? Number(decimalParts[1]) : decimalParts[1].length;
  }

  return fractionDigits;
}

export function normalizeFloat(value) {
  if (isNaN(value)) { return; }
  if (typeof value !== 'number') {
    value = Number(value);
  }
  value = parseFloat(value.toFixed(16));
  // 0.1 + 0.2 === 0.30000000000000004
  // parseFloat((0.1 + 0.2).toFixed(16)) === 0.3
  return value;
}

export function moveDecimalPoint(value, move = 0) {
  if (isNaN(value)) { return; }
  if (typeof value !== 'number') {
    value = Number(value);
  }
  value = normalizeFloat(value);
  const fractionDigits = Math.max(0, getFractionDigits(value) - move);
  value = parseFloat((value * Math.pow(10, move)).toFixed(fractionDigits));
  // moveDecimalPoint(10.21, -2) === 0.1021
  // 10.21 / 100 === 0.10210000000000001
  return value;
}
