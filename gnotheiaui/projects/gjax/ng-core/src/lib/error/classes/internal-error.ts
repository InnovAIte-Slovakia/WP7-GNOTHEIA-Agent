import { AppError } from './app-error';

export class InternalError extends AppError {

  constructor(message: string, cause?: Error, isFatal?: boolean);
  constructor(message: string, isMessageCode: boolean, cause?: Error, isFatal?: boolean);
  public constructor(message: string, isMessageCodeOrCause?: boolean | Error, causeOrIsFatal?: Error | boolean, isFatalOrNone?: boolean) {
    let isMessageCode;
    let cause;
    let isFatal;
    if (typeof isMessageCodeOrCause === 'boolean') {
      isMessageCode = isMessageCodeOrCause;
      cause = causeOrIsFatal as Error;
      isFatal = isFatalOrNone || false;
    } else {
      isMessageCode = false;
      cause = isMessageCodeOrCause as Error;
      isFatal = causeOrIsFatal || false;
    }
    super(message, { cause, isFatal, isMessageCode, isUser: false });
    this.name = 'InternalAppError';
  }
}
