import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { EnvInfoService } from '@gjax/ng-core';

@Directive({
  selector: '[ifToken]',
  standalone: false
})
export class IfTokenDirective {

  private hasView = false;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private envInfoService: EnvInfoService) {
  }

  @Input() set ifToken(token: string) {
    const hasToken = this.envInfoService.hasToken(token);
    if (hasToken && !this.hasView) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (!hasToken && this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
    }
  }
}
