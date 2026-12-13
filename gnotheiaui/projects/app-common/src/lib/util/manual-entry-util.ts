const typeToShortMap = {
  facultative: 'FC',
  obligatory: 'OT',
  booking: 'BK'
};

export function manualEntryTypeToShort(type: string) {
  return typeToShortMap[type] ?? null;
}
