// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4.1-flash
import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { EnvInfoService } from '@gjax/ng-core';

@Directive({
  selector: '[ifRole]',
  standalone: false
})
export class IfRoleDirective {

  private hasView = false;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private envInfoService: EnvInfoService) {
  }

  @Input() set ifRole(role: string) {
    const hasRole = this.envInfoService.hasRole(role);
    if (hasRole && !this.hasView) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (!hasRole && this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
    }
  }
}
