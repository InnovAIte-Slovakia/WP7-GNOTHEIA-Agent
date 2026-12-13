import { get } from 'lodash-es';
import { IMemoryWriteComponentStore } from '../components/grid/form-editor-memory-store.directive';
import { ExtendedComponentStore } from './extended-component.store';


export interface IMemoryEditStoreConf {
  dataPath: string;
  transformCreateItem?: (any) => any;
  transformUpdateItem?: (any) => any;
  customUpdateItemIndex?: (items, origItem) => number;
}

// AR: toto ne je vyuzivane realne ako store, ale aby som to mal symetricke, nechavam to rovnako
export class MemoryEditStore extends ExtendedComponentStore<any> implements IMemoryEditStoreConf, IMemoryWriteComponentStore {

  protected parentState: any;

  transformCreateItem: (any) => any;
  transformUpdateItem: (any) => any;
  customUpdateItemIndex: (items, origItem) => number;
  dataPath: string;

  constructor(protected parentStore: ExtendedComponentStore<any>, public conf: IMemoryEditStoreConf) {
    super({} as any);
    Object.assign(this, conf);
  }

  public setParentState(parentState: any) {
    this.parentState = parentState;
  }

  createItem(item: any) {
    item = this.transformCreateItem ? this.transformCreateItem(item) : item;
    const items = get(this.parentState, this.dataPath)?.slice(0) || [];
    items.push(item);
    this.parentStore.setStateProp(this.dataPath, items);
  }

  updateItem(item: any, origItem: any) {
    item = this.transformUpdateItem ? this.transformUpdateItem(item) : item;
    const items: any[] = get(this.parentState, this.dataPath)?.slice(0) || [];
    const idx = this.customUpdateItemIndex ? this.customUpdateItemIndex(items, origItem) : items.indexOf(origItem);
    items[idx] = item;
    this.parentStore.setStateProp(this.dataPath, items);
  }

  deleteItem(item: any, origItem: any) {
    const items: any[] = get(this.parentState, this.dataPath)?.slice(0) || [];
    const idx = this.customUpdateItemIndex ? this.customUpdateItemIndex(items, origItem) : items.indexOf(origItem);
    items.splice(idx, 1);
    this.parentStore.setStateProp(this.dataPath, items);
  }

}
