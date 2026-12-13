import { inject } from '@angular/core';
import { PhoneService } from '@gdf/ng-base/services/phone.service';
import { AppConfig } from '@gjax/ng-core';
import { TranslateService } from '@gjax/ng-translate';
import dayjs from 'dayjs';
import 'dayjs/locale/sk';
import { defineLocale } from 'ngx-bootstrap/chronos';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { csLocale, skLocale } from 'ngx-bootstrap/locale';
import { IAppEnv } from '../../environments/environment.common';
import { EnvInfoServiceImpl } from '../services/env-info.service';

export const langAppInitializerFactory = async () => {
  const phoneService = inject(PhoneService);
  const i18n = inject(TranslateService);
  const bsLocalceService = inject(BsLocaleService);
  const envInfoService = inject(EnvInfoServiceImpl);
  const appConfig = inject(AppConfig);

  await envInfoService.preload();
  const conf = appConfig.get<IAppEnv>();
  const lang = localStorage.getItem('locale') || conf.defaultLang;
  conf.defaultLang = lang;
  i18n.lang = lang;

  if (lang == 'sk') {
    defineLocale('sk', skLocale);
    phoneService.defaultCountry = 'SK';
  } else if (lang === 'cs') {
    defineLocale('cs', csLocale);
    phoneService.defaultCountry = 'CZ';
  }
  dayjs.locale(lang);
  bsLocalceService.use(lang);
};
