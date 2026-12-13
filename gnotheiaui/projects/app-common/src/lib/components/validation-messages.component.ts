// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'validation-messages',
  styleUrls: ['./validation-messages.component.scss'],
  templateUrl: './validation-messages.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})

export class ValidationMessagesComponent {

  @Input({ required: true }) data: string;

}
