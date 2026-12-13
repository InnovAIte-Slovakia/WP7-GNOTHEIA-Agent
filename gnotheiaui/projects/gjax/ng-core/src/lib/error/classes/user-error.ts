import { InternalError } from './internal-error';

export class UserError extends InternalError {

  constructor(message: string, cause?: Error, isFatal?: boolean);
  constructor(message: string, isMessageCode: boolean, cause?: Error, isFatal?: boolean);
  constructor(message: string, isMessageCodeOrCause?: boolean | Error, causeOrIsFatal?: Error | boolean, isFatalOrNone?: boolean) {
    super(message, isMessageCodeOrCause as any, causeOrIsFatal as any, isFatalOrNone);
    this._isUser = true;
    this.name = 'UserAppError';
  }
}
