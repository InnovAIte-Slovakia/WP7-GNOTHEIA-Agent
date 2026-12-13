import { v1 as uuid } from 'uuid';

let PAGE_TID = uuid();

export const transactionUtil = {

  get pageTid() {
    return PAGE_TID;
  },

  generateNewTid() {
    // not used now (not needed cause we do not have multipages)
    // it would be nice to inject Router here and listen for navigation,
    // but if I inject it here, we would need to rewrite this to Injectable class
    // and inject this servicebase and all subclasses would need to inject it as well
    PAGE_TID = uuid();
  }
};
