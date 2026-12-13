export function formatPsc(psc: string) {
  if (!psc || psc.length != 5) { return psc; }
  return `${psc.substring(0, 3)} ${psc.substring(3, 5)}`;
}

