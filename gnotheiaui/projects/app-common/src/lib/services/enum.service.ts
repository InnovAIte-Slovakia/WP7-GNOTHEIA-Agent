import { inject, Injectable } from '@angular/core';
import { EnumServiceImplBase } from '@gdf/ng-base/services/enum.service';
import { TranslateService } from '@gjax/ng-translate';
import { raw, Uri, uriBuilder } from '@gjax/uri';
import { Query } from 'rql/query';
import { AppEnumConfigItem } from '../enum.config';


@Injectable()
export class EnumServiceImpl extends EnumServiceImplBase<AppEnumConfigItem> {

  protected i18n = inject(TranslateService);

  protected override  getUrl(enumName: string, opts: any) {
    if (!(enumName in this.enumConfig)) { throw new Error(`Unknown enum '${enumName}'`); }
    const { name = enumName, type = 'enum', query = 'select(code,name)', onUrl, sortParam = 'name', sortMultiParams, isVersioned } = this.enumConfig[enumName];

    if (onUrl) {
      return onUrl(opts);
    }
    const queryStr = new Query(query).sort(...(sortMultiParams?.length ? sortMultiParams : [`+${sortParam}`]));
    return Uri.resolveSvcCtx(uriBuilder`/${type}/${name}/${isVersioned ? raw('current/') : ''}?${raw(queryStr)}`);
  }

  protected override getData(enumName: string) {
    switch (enumName) {
      default:
        return null;
    }
  }
}
