// Modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash: package import rewrites for ng22 hop 4 (ag-grid 36 rename, openng toastr, gjax tree fork,
// canonical ngx-bootstrap import)
import { ValueFormatterFunc } from 'ag-grid-community';
import { Injectable } from '@angular/core';
import { TranslateService } from '@gjax/ng-translate';
import bytes from 'bytes';
import { formatPsc } from '../util/format-psc';

@Injectable({ providedIn: 'root' })
export class FormatterService {

  constructor(protected i18n: TranslateService) { }

  boolean: ValueFormatterFunc = ({ value }) => this.i18n.translate(value ? 'yes' : 'no');

  booleanStrict: ValueFormatterFunc = ({ value }) => value == null ? '' : this.i18n.translate(value ? 'yes' : 'no');

  date: ValueFormatterFunc = ({ value }) => this.i18n.format(value, 'date');

  dateTime: ValueFormatterFunc = ({ value }) => this.i18n.format(value, 'dateTime');

  number: ValueFormatterFunc = ({ value }) => value == null ? '' : this.i18n.format(value, 'number'); // max 15 places (default chosen by AR)

  number0Places: ValueFormatterFunc = ({ value }) => value == null ? '' : this.i18n.format(value, 'number', 0);

  number2Places: ValueFormatterFunc = ({ value }) => value == null ? '' : this.i18n.format(value, 'number', 2, 2);

  number3Places: ValueFormatterFunc = ({ value }) => value == null ? '' : this.i18n.format(value, 'number', 3, 3);

  number6Places: ValueFormatterFunc = ({ value }) => value == null ? '' : this.i18n.format(value, 'number', 6, 6);

  percent: ValueFormatterFunc = ({ value }) => value == null ? '' : this.i18n.format(value, 'number', null, null, 'percent');

  percent2Places: ValueFormatterFunc = ({ value }) => value == null ? '' : this.i18n.format(value, 'number', 2, 2, 'percent');

  bytes: ValueFormatterFunc = ({ value }) => value == null ? '' : bytes(value);

  psc: ValueFormatterFunc = ({ value }) => value == null ? '' : formatPsc(value);

  number3PlacesWithEur: ValueFormatterFunc = ({ value }) => value == null ? '' : `${this.i18n.format(value, 'number', 3, 2)} EUR`;

}
