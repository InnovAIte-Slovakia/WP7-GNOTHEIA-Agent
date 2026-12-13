import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { ECharts, EChartsOption } from 'echarts';
import type { EChartsInitOpts } from 'echarts/types/dist/shared';

export type ChartSize = 'sm' | 'md' | 'lg' | 'xl' | 'default';

@Component({
  selector: 'app-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class ChartComponent implements OnChanges {

  /** ECharts options object */
  @Input({ required: true }) options: EChartsOption;

  /**
   * Partial options to merge into current chart options (for incremental updates).
   * Must be used as a dynamic binding `[merge]="..."` to trigger `ngOnChanges`.
   */
  @Input() merge: EChartsOption;

  /** Toggle loading animation */
  @Input() loading = false;

  /** Automatically resize chart on window resize */
  @Input() autoResize = true;

  /** Preset chart height size */
  @Input() size: ChartSize = 'default';

  /** Custom CSS class appended to the chart div */
  @Input() customClass: string;

  /** ECharts theme name */
  @Input() theme: string;

  /** ECharts init options (renderer, width, height, devicePixelRatio) */
  @Input() initOpts: EChartsInitOpts;

  /** Emits the ECharts instance after chart initialisation */
  @Output() chartInit = new EventEmitter<ECharts>();

  /** Emits ECharts click events */
  @Output() chartClick = new EventEmitter<unknown>();

  /** Emits ECharts dataZoom events */
  @Output() chartDataZoom = new EventEmitter<unknown>();

  /** Emits legend select-changed events with the new selected map */
  @Output() legendSelectChanged = new EventEmitter<Record<string, boolean>>();

  mergeOptions: EChartsOption;

  loadingOpts = {
    text: '',
    color: '#2f73d3',
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0,
  };

  get cssClass(): string {
    const sizeClass = this.size && this.size !== 'default' ? `chart--${this.size}` : '';
    return [sizeClass, this.customClass].filter(Boolean).join(' ');
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.merge && this.merge) {
      this.mergeOptions = this.merge;
    }
  }

  onChartInit(instance: ECharts): void {
    this.chartInit.emit(instance);
  }

  onLegendSelectChanged(event: { selected: Record<string, boolean> }): void {
    this.legendSelectChanged.emit(event.selected);
  }
}
