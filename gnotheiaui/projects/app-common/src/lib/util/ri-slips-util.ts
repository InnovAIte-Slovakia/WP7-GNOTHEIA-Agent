
export function getRiSlipsActions(data) {
  return data.filter((i) => i.visible).map((i) => ({
    code: `${i.documentComponent}/${i.code}`,
    label: i.name
  }));
}
