// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { HttpClient, HttpContext } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, ElementRef, inject, Input, Renderer2, ViewChild } from '@angular/core';
import { NgModel } from '@angular/forms';
import { controlContainerProvider } from '@app/common/util/control-container-provider';
import { FIELD_WRAPPER, IFieldWrapper } from '@gdf/ng-base/components/redux-page-base';
import { ErrorService } from '@gdf/ng-base/services/error.service';
import { rql } from '@gdf/ng-base/util/rql';
import { FieldComponent, NO_GUI_BLOCKING } from '@gjax/ng-core';
import { TranslateService } from '@gjax/ng-translate';
import { Uri } from '@gjax/uri';
import { BsDropdownDirective } from 'ngx-bootstrap/dropdown';
import { catchError, map, Observable, of, startWith } from 'rxjs';

const config = [
  {
    url: '/poly-context/poly-context/', code: 'polyContext', label: 'polyContext', searchAttrs: ['policyId', 'claimId',],
    defaultQuery: '', searchScr: '/'
  },
  {
    url: '/poly-context/version/', code: 'polyContextVersion', label: 'polyContextVersion', searchAttrs: ['version',],
    defaultQuery: '', searchScr: '/'
  },
  {
    url: '/poly-context/eval/', code: 'polyContextEval', label: 'polyContextEval', searchAttrs: ['info.traceId'],
    defaultQuery: '', searchScr: '/'
  },
  {
    url: '/rule/sbvr-rule/', code: 'sbvrRule', label: 'sbvrRule', searchAttrs: ['definition', 'code', 'businessId'],
    defaultQuery: '', searchScr: '/rule/search'
  },
] as const;

@Component({
  selector: 'field-global-search',
  templateUrl: './field-global-search.component.html',
  styleUrls: ['./field-global-search.component.scss'],
  // changeDetection: ChangeDetectionStrategy.OnPush, // nemoze byt, lebo neda sa pocuvat na touched zmeny
  viewProviders: [controlContainerProvider()],
  providers: [{ provide: FIELD_WRAPPER, useExisting: FieldGlobalSearchComponent }],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class FieldGlobalSearchComponent implements IFieldWrapper {

  @ViewChild(NgModel) model: NgModel;
  @ViewChild(NgModel, { read: ElementRef }) elemRef: ElementRef;
  @ViewChild(BsDropdownDirective) dropdown: BsDropdownDirective;
  @ViewChild(FieldComponent) field: FieldComponent;
  @ViewChild('menu') menuNode: ElementRef<HTMLDivElement>;

  @Input() sm = false;

  private i18n = inject(TranslateService);
  private http = inject(HttpClient);
  private errorSvc = inject(ErrorService);
  private renderer = inject(Renderer2);
  hasError = false;

  name = null;

  config = config;
  results: {
    polyContext: Observable<any[]>;
    polyContextVersion: Observable<any[]>;
    polyContextEval: Observable<any[]>;
    sbvrRule: Observable<any[]>;
  } = { polyContext: null, polyContextVersion: null, polyContextEval: null, sbvrRule: null, };

  onEnter() {
    if (~this.selectedIdx) {
      const links = this.menuNode?.nativeElement.querySelectorAll<HTMLAnchorElement>('.item-link');
      links[this.selectedIdx].click();
      return;
    }

    this.hasError = false;
    const { value } = this.model;
    if (value.length < 3) {
      this.model.control.setErrors({
        minChars: { value, message: this.i18n.translate('validation_enterAtLeastXAlphaNumericalChars', 3) }
      });
      this.hasError = true;
      this.dropdown.show();
      return;
    }

    this.results = {
      polyContext: this.search('polyContext'),
      polyContextVersion: this.search('polyContextVersion'),
      polyContextEval: this.search('polyContextEval'),
      sbvrRule: this.search('sbvrRule'),
    };
    this.dropdown.show();
  }

  private get selectedIdx() {
    const links = this.menuNode?.nativeElement.querySelectorAll('.item-link');
    if (!links?.length) { return -1; }
    return Array.from(links).findIndex((n) => n.classList.contains('selected'));
  }

  onEsc() {
    this.hideDropdown();
  }

  onArrowUp() {
    this.onArrow(true);
  }

  onArrowDown() {
    this.onArrow();
  }

  private onArrow(up?) {
    if (!this.dropdown.isOpen) { return; }
    const links = this.menuNode?.nativeElement.querySelectorAll('.item-link');
    if (!links?.length) { return; }

    const toSelectIdx = up ? Math.max(this.selectedIdx - 1, 0) : Math.min(this.selectedIdx + 1, links.length - 1);
    links.forEach((n) => n.classList.remove('selected'));
    links[toSelectIdx].classList.add('selected');
    if (up && !toSelectIdx) {
      this.menuNode.nativeElement.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      links[toSelectIdx].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  onInput() {
    const links = this.menuNode?.nativeElement.querySelectorAll('.item-link');
    links?.forEach((n) => n.classList.remove('selected'));
    if (this.hasError) {
      this.hasError = false;
      this.hideDropdown();
    }
  }

  iconClick(evt: Event) {
    evt.preventDefault();
    evt.stopPropagation();
    this.onEnter();
    this.elemRef.nativeElement.focus();
  }

  showError(error, evt) {
    this.errorSvc.onError(error);
    evt.stopPropagation();
  }


  maxHeight: string;

  setMaxHeight(maxHeight: number) {
    this.maxHeight = maxHeight ? `${maxHeight}px` : 'none';
  }

  hideDropdown(): void {
    this.dropdown.hide();
    const links = this.menuNode?.nativeElement.querySelectorAll('.item-link');
    links?.forEach((n) => n.classList.remove('selected'));
  }

  private search(code) {
    const conf = this.config.find((item) => item.code == code);
    const { url, searchAttrs, searchScr, defaultQuery } = conf;
    const value = this.model.value;
    const searchQuery = searchAttrs.map((attr) => rql`contains(${attr},${value})`).join(',');
    let query = `or(${searchQuery})`;
    if (defaultQuery) {
      query += `&${defaultQuery}`;
    }
    const searchUrl = Uri.setQuery(url, query);

    return this.http.get<any>(Uri.resolveSvcCtx(searchUrl), {
      context: new HttpContext().set(NO_GUI_BLOCKING, true),
      headers: {
        Range: 'items=0-4',
        'X-Range': 'items=0-4',
        'X-Count': 'true',
      },
      observe: 'response'
    }).pipe(
      map((res) => {
        const headers = res.headers;
        const count = Number(headers.get('content-range').split('/')[1]);
        const items = res.body;
        const retItems = items.length ? items.map((item) => ({ text: this.format(code, item), url: this.toUrl(code, item) })) : [{ isEmpty: true }];
        // headers.get('X-Has-More-Items') == 'true'
        if (count > 5) {
          retItems.push({
            text: this.i18n.translate('globalSearchMoreItemFound'), url: searchScr, hasMore: true
          });
        }
        return retItems;
      }),
      catchError((error) => of([{ isError: true, error }])),
      startWith([{ isLoading: true }])
    );
  }

  private format(code: any, item: any) {
    switch (code) {
      case 'polyContext': return `${item.claimId} - ${item.policyId}`;
      case 'polyContextVersion': return `${item.claimId?.claimId} - ${item.policyId} - ${item.version}`;
      case 'polyContextEval': return `${item.version?.claimId?.claimId} - ${item.version?.policyId} - ${item.version?.version} - ${item.execution}`;
      case 'sbvrRule': return `${item.code} - ${item.businessId}`;
    }
  }

  private toUrl(code: any, item: any) {
    switch (code) {
      case 'polyContext': return `/poly-context/${item?.claimId}/detail`;
      case 'polyContextVersion': return `/poly-context/${item?.claimId?.claimId}/${item?.version}/detail`;
      case 'polyContextEval': return `/poly-context/${item?.version?.claimId?.claimId}/${item?.version?.version}/detail`;
      case 'sbvrRule': return `/rule/${item?.code}/detail`;
    }
  }


}
