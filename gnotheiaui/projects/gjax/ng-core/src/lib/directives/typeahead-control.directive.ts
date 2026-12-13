// Generated/modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash
// ngx-bootstrap 21.2 — configurable inputs became signal inputs (input()), external writes are no
// longer supported. The two signals this subclass drives are shadowed at the instance level with
// Angular `signal`s (the base reads them via signal calls inside its async/action methods, and no
// reactive effect subscribes to them — verified against the 21.2.2 bundle, lines 1441/1637/1652).
// `typeaheadLatinize` gets its old subclass default `false` restored (lib default is `true`).
import {
  Directive, Input, signal
} from '@angular/core';

import { isPlainObject } from 'lodash-es';
import { Observable } from 'rxjs';
import { TypeaheadDirective } from 'ngx-bootstrap/typeahead';

// ngx-bootstrap 21.2 no longer exports the internal `TypeaheadOptionArr` type — local structural equivalent.
type TypeaheadOptionArr = any[] | Observable<any>;

/**
 * Extended TypeaheadDirective, to support searching from word begin
 * & prevent ENTER (submit) & DOWN ARROW (form autocomplete)
 */
@Directive({
  selector: '[typeaheadControl]',
  standalone: false
})
export class TypeaheadControlDirective extends TypeaheadDirective {

  private _typeaheadSig = signal<TypeaheadOptionArr | undefined>(undefined);
  private _latinizeSig = signal<boolean>(false);

  @Input()
  public set typeaheadControl(items) {
    this._typeaheadSig.set(items);
  }

  @Input() public formControlName: string;

  public override ngOnInit(): void {
    this.patchSignalDefaults();
    super.ngOnInit();
  }

  /**
   * Shadows the signal-input class fields with instance-level signals so the subclass keeps its
   * legacy dynamic behavior (base members are `readonly` InputSignals under ngx-bootstrap 21.2+).
   * Must run BEFORE the base ngOnInit, which reads the values synchronously.
   */
  private patchSignalDefaults(): void {
    if (!Object.prototype.hasOwnProperty.call(this, 'typeahead')) {
      Object.defineProperty(this, 'typeahead', {
        configurable: true,
        get: () => this._typeaheadSig
      });
      Object.defineProperty(this, 'typeaheadLatinize', {
        configurable: true,
        get: () => this._latinizeSig
      });
    }
  }

  public override onKeydown(e) {
    if (this._container && (e.keyCode === 38 || e.keyCode === 40)) {
      e.preventDefault();
    }
    super.onKeydown(e);
  }

  public override changeModel(match) {
    // match.value is always string, in item we should have proper type
    match.value = isPlainObject(match.item) ? match.item[this.typeaheadOptionField()] : match.item;
    super.changeModel(match);
  }

  public override testMatch(match, test) {
    // return results which start with given input
    let spaceLength;
    if (typeof test === 'object') {
      spaceLength = test.length;
      for (let i = 0; i < spaceLength; i += 1) {
        if (test[i].length > 0 && match.indexOf(test[i]) !== 0) {
          return false;
        }
      }
      return true;
    }
    return match.indexOf(test) === 0;
  }
}
