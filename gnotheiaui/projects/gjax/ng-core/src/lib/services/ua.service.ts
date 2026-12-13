// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Injectable } from '@angular/core';
import Bowser from 'bowser';

@Injectable()
export class UAService {

  private uaParser: Bowser.Parser.Parser;

  public get device() {
    return this.uaParser.getPlatform();
  }

  public get browser() {
    return this.uaParser.getBrowser();
  }

  public get isMobileOrTablet(): boolean {
    return this.device.type === 'mobile' || this.device.type === 'tablet';
  }

  constructor() {
    const ua = typeof window === 'undefined' ? '' : window.navigator.userAgent;
    this.uaParser = Bowser.getParser(ua);
  }
}
