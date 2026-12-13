import { ContentChildren, Directive, ElementRef, Input, OnChanges, OnDestroy, OnInit, QueryList, SimpleChanges, ViewChildren } from '@angular/core';
import { NgModel } from '@angular/forms';
import { TranslateService } from '@gjax/ng-translate';
import { Subscription } from 'rxjs';

@Directive({
  standalone: false
})
// tslint:disable-next-line:directive-class-suffix
export class ViewBase implements OnInit, OnDestroy, OnChanges {

  @Input() public enums: any;
  @Input() public isDirty: boolean;

  protected initialized = false;

  @ViewChildren(NgModel)
  private childFormModels: QueryList<NgModel>;
  @ViewChildren(NgModel, { read: ElementRef })
  private childFormElements: QueryList<ElementRef>;

  @ContentChildren(NgModel, { descendants: true })
  private templateChildFormModels: QueryList<NgModel>;
  @ContentChildren(NgModel, { read: ElementRef, descendants: true })
  private templateChildFormElements: QueryList<ElementRef>;

  private _subs: Subscription[] = [];

  constructor(
    protected el: ElementRef<HTMLElement>,
    protected i18n: TranslateService) { }

  public ngOnInit() { this.initialized = true; }

  // eslint-disable-next-line
  public ngOnChanges(changes: SimpleChanges) { }

  public ngOnDestroy() {
    this._subs.forEach((s) => s.unsubscribe());
  }

  public getEnum(name) {
    return this.enums && this.enums[name] || [];
  }

  protected own(...subs: Subscription[]): void {
    this._subs.push(...subs);
  }

  protected focusFirstInvalidField() {
    const elemRef = this.getInvalidFiled();
    if (!elemRef) { return; }
    let nativeElement = elemRef.nativeElement;
    if (nativeElement.tagName === 'NG-SELECT') {
      nativeElement = nativeElement.querySelector('.ng-input > input');
    }
    nativeElement && nativeElement.focus();
  }

  private getInvalidFiled() {
    let firstInvalidModel = this.childFormModels.find((fcn) => fcn.invalid && !fcn.isDisabled);
    if (firstInvalidModel) {
      const idx = this.childFormModels.toArray().indexOf(firstInvalidModel);
      return this.childFormElements.toArray()[idx];
    }
    firstInvalidModel = this.templateChildFormModels.find((fcn) => fcn.invalid && !fcn.isDisabled);
    if (firstInvalidModel) {
      const idx = this.templateChildFormModels.toArray().indexOf(firstInvalidModel);
      return this.templateChildFormElements.toArray()[idx];
    }

    return null;
  }

}
