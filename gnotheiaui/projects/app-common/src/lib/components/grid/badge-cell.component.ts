// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { AgRendererComponent } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  template: `
    @if (value && url) {
      <a class="proto-badge proto-badge-link" [routerLink]="url" [title]="title">{{ value }}</a>
    }
    @if (value && !url) {
      <span class="proto-badge">{{ value }}</span>
    }
    `,
  styles: [`
    :host { display: flex; align-items: center; }
    .proto-badge {
      display: inline-block;
      background-color: #28243a;
      border: 1px solid #49416a;
      border-radius: 5px;
      padding: 4px 10px;
      color: #9cbdff;
      font-size: 13px;
      font-weight: 400;
      line-height: 1.4;
      white-space: nowrap;
    }
    .proto-badge-link {
      text-decoration: none;
      transition: border-color 0.15s, color 0.15s;
    }
    .proto-badge-link:hover,
    .proto-badge-link:focus {
      border-color: #9cbdff;
      color: #ffffff;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class BadgeCellComponent implements AgRendererComponent {
  value: string;
  url: string;
  title: string;

  agInit(params: ICellRendererParams & { url?: string, title?: string }): void {
    this.value = params.value;
    this.url = params.url;
    this.title = params.title ?? this.value;
  }

  refresh(params: ICellRendererParams & { url?: string, title?: string }): boolean {
    this.value = params.value;
    this.url = params.url;
    this.title = params.title ?? this.value;
    return true;
  }
}
