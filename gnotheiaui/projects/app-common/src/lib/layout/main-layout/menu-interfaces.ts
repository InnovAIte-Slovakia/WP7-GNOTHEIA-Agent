import { flatten } from 'lodash-es';

export type MenuItemClickCode = 'RELEASE_CACHE' | 'BATCH_STATUS';

interface MenuDataItemBase {
  labelCode: string;
}
interface MenuDataItemParentInternal extends MenuDataItemBase {
  children: MenuDataItemInternal[];
}
interface MenuDataItemParent extends MenuDataItemParentInternal {
  children: MenuDataItem[];
  token: string; // will be calculated from children
}
interface MenuDataItemLink extends MenuDataItemBase {
  routerLink: string;
  token?: string;
}
interface MenuDataItemClick extends MenuDataItemBase {
  clickCode: MenuItemClickCode;
  token?: string;
}

export type MenuDataItemInternal = MenuDataItemParentInternal | MenuDataItemLink | MenuDataItemClick;
export type MenuDataItem = MenuDataItemParent | MenuDataItemLink | MenuDataItemClick;
export type MenuDataItemMixed = MenuDataItemParent & MenuDataItemLink & MenuDataItemClick;

export const mapItems: (item: MenuDataItemInternal) => MenuDataItem = (item) => {
  if (!('children' in item)) { return item; }

  const children = item.children.map(mapItems);
  const token = flatten(children.map(({ token: _t }) => _t)).join(' || ');
  return { ...item, children, token };
};
