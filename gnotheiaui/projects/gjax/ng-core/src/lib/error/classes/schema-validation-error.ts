import { ErrorObject } from 'ajv';
import { InternalError } from './internal-error';

const SUB_PATH_PATTERN = /((oneOf|anyOf|allOf)\/([0-9]+))/g;

export class SchemaValidationError extends InternalError {

  private url: any;
  private reqBodyStr: string;
  private method: string;
  private validationMessage: string;
  private schemaUrl: string;

  protected override getDetailInternal(forDownload?: boolean): string {
    const res = [
      `ERROR: ${this.message}`,
      `URL: ${this.method.toUpperCase()} ${this.url}`,
      `SCHEMA URL: ${this.schemaUrl}`,
      `\n${this.SEP2} VALIDATION ERRORS: ${this.SEP2}\n${this.validationMessage}`
    ];
    if (forDownload) {
      res.push(`\n${this.SEP2} REQUEST BODY: ${this.SEP2}\n${this.reqBodyStr}`);
    }
    return res.join('\n');
  }

  constructor(errors: ErrorObject[], method: string, url: string, reqBody: any, schemaUrl: string) {
    super('Request payload is invalid according to JSON Schema');

    // ajv.errorsText(null, { separator: '\n', dataVar: 'body' }) // not using, we want custom format
    const validationMessage = errors
      .map((e) => {
        const indent = (e.schemaPath.match(SUB_PATH_PATTERN) || []).length;
        return `${'>'.repeat(indent)}${indent ? ' ' : ''}'${e.instancePath.substring(1)}' ${e.message} (${e.schemaPath})`;
      })
      .join('\n');

    Object.assign(this, {
      method,
      url,
      reqBody,
      validationMessage,
      schemaUrl,
      reqBodyStr: reqBody && JSON.stringify(reqBody, null, '  ') || ''
    });
    this.addAdditionalDetail('schema-validation-error', 'json', this.reqBodyStr);
  }
}
