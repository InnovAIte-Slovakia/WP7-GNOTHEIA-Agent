import { SimpleChange } from '@angular/core';
import { get } from 'lodash-es';

/**
 * Wrapper for SimpleChange which provides methods for comparing values' nested props
 */
export class Change extends SimpleChange {

  constructor(simpleChange: SimpleChange);
  constructor(previousValue: any, currentValue: any, firstChange?: boolean);
  constructor(changeOrPreviousValue: any, currentValue?: any, firstChange?: boolean) {
    let previousValue = changeOrPreviousValue;
    if (changeOrPreviousValue instanceof SimpleChange) {
      ({ previousValue, currentValue, firstChange } = changeOrPreviousValue);
    }
    super(previousValue, currentValue, !!firstChange);
  }

  /** Checks if currentValue[path] ===  previousValue[path] (path may contain '.') */
  public eq(path: string): boolean {
    return get(this.currentValue, path) === get(this.previousValue, path);
  }

  /** Checks if currentValue[path] !==  previousValue[path] (path may contain '.') */
  public ne(path: string): boolean {
    return get(this.currentValue, path) !== get(this.previousValue, path);
  }
}
