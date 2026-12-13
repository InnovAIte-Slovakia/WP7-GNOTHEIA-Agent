import { map, Observable } from 'rxjs';

/*

public allowed: Record<string, Observable<boolean>>;
public disabled: Record<string, Observable<boolean>>;
public visible: Record<string, Observable<boolean>>;
public hidden: Record<string, Observable<boolean>>;
public required: Record<string, Observable<boolean>>;
public data: Record<string, Observable<any>>;

constructor() {
    super();
    initFieldsConfig(this, getFieldsConfig(this));
}

*/

export function initFieldsConfig(page, config: Record<string, () => Observable<any>>) {
  page.allowed = Object.create(null);
  page.disabled = Object.create(null);
  page.visible = Object.create(null);
  page.hidden = Object.create(null);
  page.required = Object.create(null);
  page.data = Object.create(null);

  for (const [configProp, configFn] of Object.entries(config)) {
    const config$ = configFn();
    const [, type, prop] = configProp.match(/^(allowed|disabled|visible|hidden|required|data)-(.+)$/);
    page[type][prop] = config$;
    if (type === 'allowed') {
      page.disabled[prop] = config$.pipe(map((val) => !val));
    } else if (type === 'disabled') {
      page.allowed[prop] = config$.pipe(map((val) => !val));
    } else if (type === 'visible') {
      page.hidden[prop] = config$.pipe(map((val) => !val));
    } else if (type === 'hidden') {
      page.visible[prop] = config$.pipe(map((val) => !val));
    }
  }
}
