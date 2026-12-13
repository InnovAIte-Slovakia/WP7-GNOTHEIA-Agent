/*
Adapted from https://github.com/ng2-ui/overlay (MIT License)
Copyright (c) 2016 Allen Kim <allenhwkim@gmail.com>
See THIRD_PARTY_NOTICES.md in this library for the full license text.

Included to project since angular9 support, because project was not maintained and was necessary fix it

Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
*/

import { Injectable } from '@angular/core';

import { NguiOverlay } from './overlay';

@Injectable()
export class NguiOverlayManager {
  // list of overlay objects
  static overlays: { [id: string]: NguiOverlay } = {};

  register(overlay: NguiOverlay): void {
    NguiOverlayManager.overlays[overlay.id] = overlay;
    // console.log('overlay.register, OverlayManager.overlays', OverlayManager.overlays);
  }

  open(arg: string | NguiOverlay, event?: Event): void {
    const overlay: NguiOverlay = typeof arg === 'string' ? NguiOverlayManager.overlays[arg] : arg;
    if (!overlay.opened) {
      overlay.positionIt(event);
      overlay.opened = true;
    }
  }

  close(arg: string | NguiOverlay): void {
    const overlay: NguiOverlay = typeof arg === 'string' ? NguiOverlayManager.overlays[arg] : arg;
    overlay.element.style.display = 'none';
    overlay.opened = false;
  }
}

