import { Component } from '@angular/core';
import { EnvInfoService, ExtraModuleInjector } from '@gjax/ng-core';

let envInfoService: EnvInfoService;
/**
 * Checks if token is availible and attaches boolean value to the decorated
 * property.
 *
 * ```ts
 *
 *  class SomeClass {
 *    @hasToken('person#read')
 *    public readonly editable: boolean
 * }
 * ```
 *
 * @param token
 */
export function hasToken(token: string): PropertyDecorator {
  return (target: any, key: string | symbol): void => {
    decorate(token)(target, key);
  };
}

export function hasNotToken(token: string): PropertyDecorator {
  return (target: any, key: string | symbol): void => {
    decorate(token, true)(target, key);
  };
}

function decorate(token, invert?): PropertyDecorator {
  return function decorator(target: Component, key): void {
    function getter(this: any) {
      const retVal = getEnvInfoService().hasToken(token); // injector is not availible sooner
      return invert ? !retVal : retVal;
    }

    // Replace decorated property with a getter that returns the observable.
    if (delete target[key]) {
      Object.defineProperty(target, key, {
        get: getter,
        enumerable: true,
        configurable: true
      });
    }
  };
}

function getEnvInfoService(): EnvInfoService {
  return envInfoService || (envInfoService = ExtraModuleInjector.get<EnvInfoService>(EnvInfoService));
}
