/*
Adapted from https://github.com/ng2-ui/overlay (MIT License)
Copyright (c) 2016 Allen Kim <allenhwkim@gmail.com>
See THIRD_PARTY_NOTICES.md in this library for the full license text.

Included to project since angular9 support, because project was not maintained and was necessary fix it

Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
*/
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { NguiOverlayManager } from './overlay-manager';
import { NguiOverlayDirective } from './overlay.directive';

export {
  NguiOverlayManager
};

@NgModule({
  imports: [CommonModule, FormsModule],
  declarations: [NguiOverlayDirective],
  providers: [NguiOverlayManager],
  exports: [NguiOverlayDirective]
})
export class NguiOverlayModule { }
