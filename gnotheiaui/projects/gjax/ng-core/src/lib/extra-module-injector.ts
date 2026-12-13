import { Injectable, Injector } from '@angular/core';

// @dynamic
@Injectable({ providedIn: 'root' })
export class ExtraModuleInjector {
  // https://stackoverflow.com/questions/37906632/angular-2-inject-a-dependency-into-a-decorator-factory

  private static injector: Injector;

  public static get<T>(token: any, notFounValue?: T): T {
    return ExtraModuleInjector.injector ? ExtraModuleInjector.injector.get<T>(token, notFounValue) : notFounValue;
  }

  constructor(public injector: Injector) {
    ExtraModuleInjector.injector = injector;
  }

}


