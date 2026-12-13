import { TranslateService } from '@gjax/ng-translate';
import { MenuDataItemInternal, mapItems } from './menu-interfaces';


export function menuDataFn(i18n: TranslateService) {
  const menuData: MenuDataItemInternal[] = [
    {
      labelCode: 'releaseCache',
      token: 'ADMIN',
      clickCode: 'RELEASE_CACHE'
    },
  ];
  return menuData.map(mapItems);
}
