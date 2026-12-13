import { Optional } from '@angular/core';
import { ControlContainer, NgForm, NgModelGroup } from '@angular/forms';

export const controlContainerProvider = () => ({
  provide: ControlContainer, useFactory: (form: NgForm, group: NgModelGroup) => group || form,
  deps: [[new Optional(), NgForm], [new Optional(), NgModelGroup]]
});

