import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, Input } from '@angular/core';
import { NguiOverlayManager } from './overlay-manager';

export interface IGuiBlocking {
  loading: string[];
  blocking: string[];
}

let ID = 0;

@Component({
  selector: 'gui-blocker',
  styleUrls: ['./gui-blocker.component.scss'],
  templateUrl: './gui-blocker.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class GuiBlockerComponent implements AfterViewInit {

  @Input()
  public set guiBlocking(guiBlocking: IGuiBlocking) {
    this._guiBlocking = guiBlocking;
    this._ready && this.toggle();
  }

  public overlayId: string;
  public state = '';
  public width = '100%';

  private _ready: boolean;
  private _guiBlocking: IGuiBlocking;

  private h1;
  private h2;

  private get blocking() {
    return !!this._guiBlocking && !!this._guiBlocking.blocking.length;
  }
  private get loading() {
    return !!this._guiBlocking && !!this._guiBlocking.loading.length;
  }

  constructor(private cd: ChangeDetectorRef, private overlay: NguiOverlayManager) {
    this.overlayId = `overlay_${++ID}`;
  }

  public ngAfterViewInit() {
    // overlay is not registred unles afterViewInit
    this._ready = true;
    this.toggle();
  }

  private toggle() {
    this.toggleLoading();
    this.toggleBlocking();
  }

  private toggleLoading() {
    if (this.loading) {
      // add to classes one after other, so we can switch width first to 0% then to e.g. 20%
      if (/loading/.test(this.state)) { return; }
      this.state = 'loading-start';
      this.width = '0';
      this.h1 = setTimeout(() => {
        this.state += ' loading';
        this.width = '20%';
        this.cd.markForCheck();
      }, 100);
      this.h2 = setInterval(() => {
        const w = parseInt(this.width);
        if (w < 90) {
          this.width = `${w + 10}%`;
          this.cd.markForCheck();
        }
      }, 500);
    } else {
      this.state = '';
      this.width = '100%';
      this.h1 && clearTimeout(this.h1);
      this.h2 && clearInterval(this.h2);
    }
  }

  private toggleBlocking() {
    if (this.blocking) {
      this.overlay.open(this.overlayId, null);
    } else {
      this.overlay.close(this.overlayId);
    }
  }

}
