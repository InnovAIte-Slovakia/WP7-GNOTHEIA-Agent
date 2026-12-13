import { Directive } from '@angular/core';
import { DATETIME_DISPLAY_FORMAT } from '@app/common/util/consts';
import { ExtraModuleInjector } from '@gjax/ng-core';
import { TranslateService } from '@gjax/ng-translate';
import dayjs from 'dayjs';
import { EChartsOption, LineSeriesOption } from 'echarts';
import { flatMap, flatten } from 'lodash-es';

export type ChartData = { value: number, timestamp: string }[];

@Directive()
export abstract class ChartBase {

  public options: EChartsOption;

  protected COLOR_RED = '#d52121';
  protected COLOR_BLUE = '#2f73d3';
  protected COLOR_LIGHT_BLUE = '#9ac0ef';
  protected COLOR_ORANGE = '#fc7305';
  protected COLOR_GREEN = '#78ba4f';
  protected COLOR_YELLOW = '#ecb401';
  protected COLOR_PURPLE = '#877ffd';
  protected COLOR_PINK = '#ec82ef';

  protected i18n = ExtraModuleInjector.get<TranslateService>(TranslateService);

  private flattenedArr = [];

  protected buildDetaulOptions(series: EChartsOption['series'], active?): EChartsOption {
    const seriesArr = Array.isArray(series) ? series : [series];

    if (active) {
      const selectedSeries = seriesArr.filter((item) => {
        let isSelected: boolean = false;
        for (const key of Object.keys(active)) {
          if (key === item.name && active[key] === true) {
            isSelected = true;
          }
        }
        return item && isSelected;
      });
      this.flattenedArr = flatten(flatMap(selectedSeries, ({ data }) => data as any[])).filter((item) => typeof item === 'number');
    } else {
      this.flattenedArr = flatten(flatMap(seriesArr, ({ data }) => data as any[])).filter((item) => typeof item === 'number');
    }

    const max = Math.ceil(Math.max(0, ...this.flattenedArr));
    const min = Math.floor(Math.min(0, ...this.flattenedArr));

    return {
      backgroundColor: '#fff',
      legend: {
        data: seriesArr.map(({ name }) => name?.toString()),
        right: 110,
        top: 10
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          label: { formatter: (params) => dayjs(params.value).format(DATETIME_DISPLAY_FORMAT) }
        }
      },
      xAxis: { type: 'time', axisLabel: {} },
      yAxis: { type: 'value', min, max },
      dataZoom: [{ start: 0, end: 100, labelFormatter: (value, valueStr) => dayjs(value).format(DATETIME_DISPLAY_FORMAT) }],
      series
    };
  }

  protected lineSerie(data, nameCode, color, type: ('text' | 'boolean') = 'text', places = 3, suffix = ''): LineSeriesOption {
    return {
      name: this.i18n.translate(nameCode),
      type: 'line',
      step: 'start',
      symbol: 'none',
      areaStyle: { opacity: 0 },
      tooltip: {
        valueFormatter: (value) => value == null ? '-' : type === 'boolean' ?
          this.i18n.format(value, 'boolean') :
          `${this.i18n.format(value, 'number', places, places)} ${suffix}`
      },
      data,
      color
    };
  }
}
