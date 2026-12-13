// Modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash: ajv + ajv-formats load lazily behind a dynamic import on
// the first schema compile (bundle plan WP1); the GJAX_AJV_CONSTRUCTOR token stays honoured when provided —
// keyword patches, options and custom formats are unchanged
import { HttpClient, HttpContext, HttpContextToken, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Inject, Injectable, InjectionToken, Optional } from '@angular/core';
import { Uri } from '@gjax/uri';
import type Ajv from 'ajv';
import type { Options, ValidateFunction } from 'ajv';
import { cloneDeep, isArray, isPlainObject } from 'lodash-es';
import { Observable, of } from 'rxjs';
import { concatMap, map, switchMap } from 'rxjs/operators';
import { SchemaValidationError } from '../../error';
import { NO_GUI_BLOCKING } from './gui-blocking.interceptor';

// JsonSchemaValidationInterceptor does not statically import the Ajv constructor: ajv and
// ajv-formats are sizeable FESM packages (~113 kB min) and would otherwise ride along in the
// initial bundle of every app that registers this interceptor. On the first schema compile the
// interceptor dynamically imports them and keeps the ready instance for later compiles.
// An app may still hand over its own constructor:
//
//        {  provide: GJAX_AJV_CONSTRUCTOR,  useValue: Ajv },
//
// (the injected constructor wins; else the lazy import is used). The ajv options, the
// multipleOf keyword patch and the custom formats are unchanged; the older upstream
// references stay in the notes below.
//    https://github.com/ajv-validator/ajv/pull/748,
//    https://github.com/ajv-validator/ajv/issues/687)

export const GJAX_AJV_CONSTRUCTOR = new InjectionToken<any>('gjax-ajv-constructor');
export const GJAX_AJV_REMOVE_ADDITIONAL = new InjectionToken<string>('gjax-ajv-removeAdditional');
export const GJAX_AJV_DISCRIMINTAOR = new InjectionToken<boolean>('gjax-ajv-discriminator');
export const NO_JSON_SCHEMA_VALIDATION = new HttpContextToken(() => false);

@Injectable()
export class JsonSchemaValidationInterceptor implements HttpInterceptor {

  private cache: { [key: string]: ValidateFunction } = {};

  private ajvInstance: Promise<Ajv>;

  constructor(
    private http: HttpClient,
    @Optional() @Inject(GJAX_AJV_CONSTRUCTOR) private ajvConstructor: any,
    @Optional() @Inject(GJAX_AJV_REMOVE_ADDITIONAL) private removeAdditional: any,
    @Optional() @Inject(GJAX_AJV_DISCRIMINTAOR) private discriminator: boolean
  ) { }

  public intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const { body, params, method, url, headers } = req;
    let skipValidation;

    if (params.has('noSchemaValidation')) { // missuse of params (TODO: what would be better??)
      req = req.clone({ params: params.delete('noSchemaValidation') });
      skipValidation = true;
    }
    if (headers.has('X-NoSchemaValidation')) { // this will stay in request, params wont work for repeated request
      skipValidation = true;
    }
    if (req.context.get(NO_JSON_SCHEMA_VALIDATION)) {
      skipValidation = true; // THIS IS THE CORRECT WAY (latera angular version)
    }
    if (skipValidation || !body || !(isPlainObject(body) || isArray(body))) {
      return next.handle(req);
    }

    return this.getValidateFn(method, url).pipe(
      map((validateFn) => this.validateRequest(req, validateFn)),
      switchMap((validatedReq) => next.handle(validatedReq))
    );
  }

  private getAjvInstance(): Promise<Ajv> {
    return this.ajvInstance ??= this.createAjvInstance();
  }

  private createAjvInstance(): Promise<Ajv> {
    const ajvConstructorPromise: Promise<any> = this.ajvConstructor
      ? Promise.resolve(this.ajvConstructor)
      : import('ajv').then((m) => m.default);
    return Promise.all([ajvConstructorPromise, import('ajv-formats')]).then(
      ([ajvConstructor, formatsModule]) => this.createAjv(ajvConstructor, formatsModule.default)
    );
  }

  private createAjv(ajvConstructor: any, addFormats: any): Ajv {
    const opts: Options = {
      removeAdditional: this.removeAdditional || 'all', // temporarily, true, should be enough, when BL correctly has 'false' everywhere
      allErrors: true,
      validateSchema: false, // temporarily, while we have v3
      useDefaults: true,
      coerceTypes: true,
      strict: 'log',
      discriminator: this.discriminator
    };
    const ajv = new ajvConstructor(opts);

    ajv.removeKeyword('multipleOf');
    ajv.addKeyword({
      keyword: 'multipleOf',
      async: false,
      errors: true,
      type: 'number',
      validate: this.multipleValidator,
    });

    addFormats(ajv);
    ajv.addFormat('local-time', /^(\d{2}):(\d{2})(?:(?=:\d):)?(\d{2}(?:\.\d*)?)?((-(\d{2}):(\d{2})|Z)?)$/i);
    ajv.addFormat('local-date-time', /^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?$/i);
    return ajv;
  }

  private getValidateFn(method: string, url: string): Observable<ValidateFunction> {
    const schemaUrlSegments = ['schema', method.toLowerCase(), 'request'];
    const schemaUrl = Uri.resolveSvcCtx(Uri.appendSegments(Uri.stripQuery(url), ...schemaUrlSegments));

    if (schemaUrl in this.cache) {
      return of(this.cache[schemaUrl]);
    }
    return this.http.get(schemaUrl, {
      context: new HttpContext().set(NO_GUI_BLOCKING, true)
    }).pipe(
      concatMap((schema) => this.getAjvInstance().then((ajv) => {
        const validateFn = this.cache[schemaUrl] = ajv.compile(schema);
        (validateFn as any).schemaUrl = schemaUrl; // stpre for error handling
        return validateFn;
      }))
    );
  }

  private validateRequest(req: HttpRequest<any>, validateFn: ValidateFunction): HttpRequest<any> {
    const body = cloneDeep(req.body); // do not mutate original body (filtering will be applied)
    if (!validateFn(body)) {
      throw new SchemaValidationError(validateFn.errors, req.method, req.url, req.body, (validateFn as any).schemaUrl);
    }
    return req.clone({ body });
  }

  // https://kbalavignesh.medium.com/creating-multipleof-custom-keyword-for-ajv-f73ea252d0ec
  multipleValidator = (schemaNum, testNum) => {
    if (schemaNum == 0 || !(typeof testNum == 'number' && isFinite(testNum))) {
      return false;
    }
    const testNumDecimals = this.getFractionPoint(testNum);
    const schemaNumDecimals = this.getFractionPoint(schemaNum);

    const maxDecimalNum = Math.max(testNumDecimals, schemaNumDecimals);
    const multiplier = Math.pow(10, maxDecimalNum);

    if (Math.round(testNum * multiplier) % Math.round(schemaNum * multiplier) !== 0) {
      return false;
    }
    return true;
  };

  private getFractionPoint(num) {
    let fractionPoints = 0;
    if (isNaN(num)) return fractionPoints;

    if (typeof num !== 'number') {
      num = Number(num);
    }

    const numStr = num.toString();
    const isExp = /e-/.test(numStr); // (0.0000001 and lower).toString() === '1e-7'
    const decimalParts = numStr.split(isExp ? 'e-' : '.');

    if (decimalParts.length === 2) {
      fractionPoints += isExp ? Number(decimalParts[1]) : decimalParts[1].length;
    }

    return fractionPoints;
  }

}
