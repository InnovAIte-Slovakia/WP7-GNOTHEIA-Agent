// Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4.1-flash
import { AfterViewInit, Directive, ElementRef, OnDestroy, inject } from '@angular/core';

/**
 * Keeps the grid at its closed height while the editor form is open, so opening
 * the form does not shrink the grid, and scrolls the form into view instead.
 */
@Directive({
  selector: '[appKeepGridHeight]',
  standalone: false
})
export class KeepGridHeightDirective implements AfterViewInit, OnDestroy {

  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private readonly formObserver = new MutationObserver(() => this.syncFormState());
  private readonly gridSizeObserver = new ResizeObserver(() => this.rememberGridHeight());
  private closedGridHeight = 0;
  private formOpen = false;
  private frameId: number | null = null;

  ngAfterViewInit(): void {
    this.formObserver.observe(this.host, { childList: true, subtree: true });
    const grid = this.gridWrapper;
    if (grid) {
      this.gridSizeObserver.observe(grid);
    }
    this.rememberGridHeight();
    this.syncFormState();
  }

  ngOnDestroy(): void {
    this.formObserver.disconnect();
    this.gridSizeObserver.disconnect();
    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
    }
  }

  private syncFormState(): void {
    const form = this.host.querySelector<HTMLElement>('.form-grid-content');
    if (form && !this.formOpen) {
      this.formOpen = true;
      this.lockGridHeight();
      this.scrollToForm(form);
    } else if (!form && this.formOpen) {
      this.formOpen = false;
      this.unlockGridHeight();
    }
  }

  private lockGridHeight(): void {
    const grid = this.gridWrapper;
    if (grid && this.closedGridHeight > 0) {
      grid.style.minHeight = `${this.closedGridHeight}px`;
    }
  }

  private unlockGridHeight(): void {
    const grid = this.gridWrapper;
    if (grid) {
      grid.style.minHeight = '';
    }
    this.rememberGridHeight();
  }

  private rememberGridHeight(): void {
    if (this.formOpen) {
      return;
    }
    const grid = this.gridWrapper;
    if (grid) {
      this.closedGridHeight = Math.round(grid.getBoundingClientRect().height);
    }
  }

  private scrollToForm(form: HTMLElement): void {
    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
    }
    this.frameId = requestAnimationFrame(() => {
      this.frameId = requestAnimationFrame(() => form.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    });
  }

  private get gridWrapper(): HTMLElement | null {
    return this.host.querySelector<HTMLElement>('.spoiler-wrapper');
  }

}
