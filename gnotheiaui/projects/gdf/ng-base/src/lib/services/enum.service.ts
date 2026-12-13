import { HttpClient } from '@angular/common/http';
import { InjectionToken, inject } from '@angular/core';
import { EnumService, forkJoinObject } from '@gjax/ng-core';
import { Observable } from 'rxjs';
import { catchError, map, shareReplay } from 'rxjs/operators';

const CACHE: { [key: string]: Observable<IEnumItem[]> } = {};

interface IEnumItem {
  code: string;
  name: string;
  [key: string]: any;
}

export interface IEnumConfigItem {
  name?: string; // defaults to object key
  type?: string; // defaults to 'enum'
  query?: string; // defaults to 'select(code,name)'
  onDataLoad?: (data: any, opts?: any) => IEnumItem[]; //post processing for loaded data
  onUrl?: (opts?: any) => string;
  sortParam?: string;
  sortMultiParams?: string[];
}

export interface IEnumConfig<T = IEnumConfigItem> {
  [key: string]: T;
}

export const NG_ENUM_CONFIG = new InjectionToken<IEnumConfig>('app-enum-config');

export abstract class EnumServiceImplBase<T extends IEnumConfigItem = IEnumConfigItem> extends EnumService {

  protected http: HttpClient = inject(HttpClient);
  protected enumConfig: IEnumConfig<T> = inject(NG_ENUM_CONFIG) as IEnumConfig<T>;

  public getEnum(enumName, opts?: any): Observable<IEnumItem[]> {
    const url = this.getUrl(enumName, opts);
    const cacheKey = enumName + url;
    if (cacheKey in CACHE) {
      return CACHE[cacheKey];
    }
    // NTH: if same enum is called while req is not finished yet, cache will not be hit
    // maybe we cauld cache obsrvables, but I was not able to quickly do it (multi subscribes, share() etc..)
    const requestOptions: Record<string, any> = opts?.requestOptions ?? {};
    if (opts?.getAllItems) { // BL limit is 500 items by default
      requestOptions.headers ??= {};
      Object.assign(requestOptions.headers, {
        Range: 'items=0',
        'X-Range': 'items=0',
      });
    }
    const data = this.getData(enumName, opts);
    const enum$: Observable<IEnumItem[]> = (data ? data : this.http.get<any>(url, requestOptions)).pipe(
      map((items) => {
        if (this.enumConfig[enumName].onDataLoad) {
          return this.enumConfig[enumName].onDataLoad(items, opts);
        }
        return items;
      }),
      shareReplay(1),
      catchError((e) => {
        delete CACHE[cacheKey];
        throw e;
      })
    );

    return (CACHE[cacheKey] = enum$);
  }

  // Modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash: also deletes query-parametrized
  //   cache entry variants of the same enum (URLs built from different opts share the base key as a prefix)
  public clearCache(enumName: string, opts?: any): void {
    const cacheKey = enumName + this.getUrl(enumName, opts);
    for (const key of Object.keys(CACHE)) {
      if (key === cacheKey || key.startsWith(cacheKey + '&')) {
        delete CACHE[key];
      }
    }
  }

  public getEnums(enumNames: string[]): Observable<{ [key: string]: IEnumItem[] }> {
    return forkJoinObject(enumNames.reduce((obj, enumName) => ({ ...obj, [enumName]: this.getEnum(enumName) }), {}));
  }

  protected abstract getUrl(enumName: string, opts?: any): string;

  protected getData(enumName: string, opts?: any): null | Observable<IEnumItem[]> {
    return null;
  }
}
