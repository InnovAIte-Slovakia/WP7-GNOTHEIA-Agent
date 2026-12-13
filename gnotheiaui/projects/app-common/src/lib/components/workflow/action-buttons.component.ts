// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { Component, EventEmitter, Input, Output, inject, ChangeDetectionStrategy } from '@angular/core';
import { ModalService } from '@gdf/ng-base/services/modal.service';
import { TranslateService } from '@gjax/ng-translate';
import { firstValueFrom } from 'rxjs';

interface Actions {
  [key: string]: { name: string }
}

interface Meta {
  actions: Actions,
  uiFunctions: { [key: string]: any }
}

export interface Action {
  code: string;
  label?: string;
  redirectCode?: string
}

@Component({
  selector: 'app-action-buttons',
  styleUrls: ['./action-buttons.component.scss'],
  templateUrl: './action-buttons.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ActionButtonsComponent {

  @Input() actionsArray: Action[];
  private modal = inject(ModalService);
  private i18n = inject(TranslateService);

  @Input() set meta(meta: Meta) {
    const actionsArray = meta?.actions ? Object.entries(meta.actions).map(([code, { name }]) => ({
      code,
      label: name,
      redirectCode: meta?.uiFunctions?.[`${code}RedirectCode`]
    })) : [];
    this.actionsArray = actionsArray;
  }

  @Input() labelCode = 'workflow';
  @Input() disabled = false;
  @Input() btnGroupClass = '';
  @Input() btnDropdownClass = 'btn btn-menu btn-secondary';
  @Input() skipQuestion = false;
  @Input() dropup = false;

  @Output() actionClick = new EventEmitter<Action>();

  public async handleActionClick(action: Action) {
    if (this.skipQuestion || await firstValueFrom(this.modal.question(this.i18n.translate('confirmWfAction', action.label), true))) {
      this.actionClick.emit(action);
    }
  }

}
