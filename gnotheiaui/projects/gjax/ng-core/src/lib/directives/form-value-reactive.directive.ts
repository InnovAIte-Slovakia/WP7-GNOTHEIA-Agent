/**
 * The descendants() traversal is derived from angular-redux/form's ConnectBase
 * https://github.com/angular-redux/form/blob/master/source/connect/connect-base.ts (MIT License)
 * Copyright (c) 2016 Chris Bond
 * See THIRD_PARTY_NOTICES.md in this library for the full license text.
 *
 * Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
 */
import { AfterViewChecked, AfterViewInit, ChangeDetectorRef, Directive, EventEmitter, Input, OnDestroy, Output } from '@angular/core';
import { get, isEqual, isPlainObject, mergeWith, set } from 'lodash-es';
import { debounceTime, filter, map } from 'rxjs/operators';
import traverse from 'traverse';
import { IFormValueChange } from '../form-util';

import { AbstractControl, FormGroupDirective, NgControl, UntypedFormArray, UntypedFormControl, UntypedFormGroup } from '@angular/forms';

// AR: toto nemozem, tak len asi ANY zatial, TODO: refactor (jdaup)
// import { ValidationFormGroup } from 'common/directives/validation-form-group-directive';

interface IControlPair {
  path: Array<string | number>;
  control: AbstractControl;
}

const resolvedPromise = (() => Promise.resolve(null))();

/**
 * Directive for <form> which allows to provide 'formValue' attribute (pass data to form)
 * & listen to 'formValueChange' event
 */
@Directive({
  selector: '[formGroup][formValue]',
  standalone: false
})
export class FormValueReactiveDirective implements AfterViewInit, OnDestroy, AfterViewChecked {

  @Output() public formValueChange: EventEmitter<IFormValueChange> = new EventEmitter();

  @Input() public set formValue(formValue: any) {
    this._formValue = formValue || {};
    // we need to let all form processing to be done, before patching the value
    // e.g. select options may be changed, etc., so call patch after content checked
    this.patchValueShouldBeCalled = true;

    // if (this.form.control instanceof ValidationFormGroup) {
    (this.form.control as any).formValue = formValue; // store it, so autoregistered components (jdaup) can check if value does not exists
  }

  public get formValue(): any { return this._formValue; }

  private _formValue: any;
  private _lastFormValue: any;
  private initialized = false;
  private formSubscription: any;
  private patchValueShouldBeCalled: boolean;

  constructor(
    private form: FormGroupDirective,
    cd: ChangeDetectorRef
  ) {
  }

  public ngAfterViewChecked() {
    if (this.patchValueShouldBeCalled) {
      resolvedPromise.then(() => this.patchValue());
      this.patchValueShouldBeCalled = false;
    }
  }

  public ngAfterViewInit() {
    this.initialized = true;

    // we need to wait until all form controls are registred
    resolvedPromise.then(() => this.patchValue());

    this.formSubscription = this.form.valueChanges.pipe(
      debounceTime(0), // prevent multiple changes (e.g. when setting formValue)
      // AR: next line probably not needed for reactive
      // skip(1), // to prevent pulling (initial empty) value from form
      map((values) => this.getValueChange(this.form.value)), // take current value, not the one before debounce
      filter((diff) => diff.isChange)
    ).subscribe((diff) => this.formValueChange.emit(diff)
    );
  }

  public ngOnDestroy() {
    this.formSubscription && this.formSubscription.unsubscribe();
  }

  private patchValue() {
    // flag if control hasValue but formValue doesnt
    // i.e. FormControl is created with default value
    let hasDefaultValue = false;

    if (!this.initialized || !this.formValue) { return; }
    const formElement = this.form.control === undefined ? this.form : this.form.control;
    const children = this.descendants([], formElement);

    const tempLastFormValue: any = {};
    children.forEach(({ path, control }) => {
      const value = get(this._formValue, path);
      if (value === undefined && control.value !== undefined) {
        hasDefaultValue = true;
      }
      set(tempLastFormValue, path, value);

      if (value !== undefined && control.value !== value) { // NTH: perf: deep compare
        control.patchValue(value, { emitEvent: true });
        control.updateValueAndValidity({/*emitEvent:false*/ });
      }
    });

    if (hasDefaultValue) {
      // this._lastFormValue = this._formValue;
      this._lastFormValue = tempLastFormValue; // will be used by getValueChange
      const diff = this.getValueChange(this.form.value);
      diff.isChange && this.formValueChange.emit(diff);
    }

    this._lastFormValue = this.form.form.getRawValue();
  }

  private descendants(path: Array<string | number>, formElement: any): IControlPair[] {
    // https://github.com/angular-redux/form/blob/master/source/connect/connect-base.ts
    if (formElement instanceof UntypedFormArray) {
      const arrayOfPairs = formElement.controls.map((c, index) => this.descendants(path.concat([index]), c));
      return [].concat(...arrayOfPairs)
        .filter((pair) => isChildOf(this.form, pair.control));
    }
    if (formElement instanceof UntypedFormGroup) {
      return Object.entries(formElement.controls)
        .reduce((arr, [k, control]) => arr.concat({ path: path.concat([...k.split('.')]), control }), [])
        .filter((pair) => isChildOf(this.form, pair.control));
    }
    if (formElement instanceof NgControl || formElement instanceof UntypedFormControl) {
      return [{ path, control: formElement as any }];
    }

    throw new Error(`Unknown type of form element: ${formElement.constructor.name}`);

    function isChildOf(form: FormGroupDirective, control: AbstractControl): boolean {
      const parent = (control as any)._parent;
      return parent === form.control || parent === form;
    }
  }

  private getValueChange(formValue): IFormValueChange {
    // returns {newValues:{'a.b':'somevalue','a.v':1},oldValues...}
    formValue = this.form.form.getRawValue(); // get also disabled values

    const oldFormValue = this._lastFormValue;
    const mergedValues = mergeWith({}, oldFormValue, formValue, (objValue, srcValue) => {
      // we treat arrays as 'simple values', they are replaced whole
      // currently we do not expects array value changes other, than removeing/adding items in arrays of simple types
      return Array.isArray(objValue) ? srcValue : undefined; // undefined so its handled by lodash-es
    });

    const change = traverse(mergedValues).reduce(function (this: any, retVal, mergedValue) {
      const oldValue = this.isRoot ? oldFormValue : get(oldFormValue, this.path);
      const newValue = this.isRoot ? formValue : get(formValue, this.path);


      if (isPlainObject(mergedValue)) {
        if (newValue === undefined) {
          this.block(); // don't go deeper we dont want to do anything
        }
        return retVal; // go deeper
      }

      // if (isPlainObject(mergedValue) /*&& newValue !== undefined*/) { return retVal; } // go deeper

      this.block(); // don't go deeper in this branch we have leaf (for arrays is essential not to go)


      if (isEqual(newValue, oldValue)) { // leaves are equal
        return retVal;
      }

      // leaves are different
      const path = this.path.join('.');
      // unwind changed paths
      // ['a','b','c'] -> ['a', 'a.b', 'a.b.c']
      const changedProps: string[] = this.path.map((p: string, idx: number, parts: string[]) => parts.slice(0, idx + 1).join('.'));
      // ['a', 'a.b', 'a.b.c'] -> { a: true, 'a.b': true, 'a.b.c': true }
      const changedPaths = changedProps.reduce((o, k) => (o[k] = true, o), {});

      return {
        newValues: { ...retVal.newValues, [path]: newValue },
        oldValues: { ...retVal.oldValues, [path]: oldValue },
        changedPaths: { ...retVal.changedPaths, ...changedPaths },
        isChange: true
      };
    }, { isChange: false });
    this._lastFormValue = formValue;
    return change;

  }
}
