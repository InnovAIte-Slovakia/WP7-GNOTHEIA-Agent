// Modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/deepseek-v4.1-flash
import { Injectable } from '@angular/core';
import { TranslateService } from '@gjax/ng-translate';

@Injectable()
export class ValidationService {
  constructor(private i18n: TranslateService) { }

  public getValidatorErrorMessage(validatorName: string, validatorValue?: any, customMessages?: { [key: string]: string }): string {
    if (customMessages && customMessages[validatorName]) {
      return customMessages[validatorName];
    }

    if (validatorValue.message) {
      return validatorValue.message;
    }

    const t = this.i18n.translate.bind(this.i18n);
    const config = {
      required: t('valiRequired'),
      email: t('valiEmail'),
      minimum: t('valiMinimum', validatorValue.minimum),
      maximum: t('valiMaximum', validatorValue.maximum),
      minimumDateTime: t('valiMinimumDateTime', validatorValue.minimum),
      maximumDateTime: t('valiMaximumDateTime', validatorValue.maximum),
      minlength: t('valiMinLength', validatorValue.requiredLength),
      maxlength: t('valiMaxLength', validatorValue.requiredLength),
      badDate: t('valiDate', validatorValue.value),
      badDateTime: t('valiDate', validatorValue.value),
      badDateMonthYear: t('valiDateMonthYear', validatorValue.value),
      badTime: t('valiTime', validatorValue.value),
      badYear: t('valiYear', validatorValue.value),
      badInteger: t('valiInteger', validatorValue.value),
      invalidItem: t('valiItem', validatorValue.value),
      pattern: t('valiPatternNoHint'),
      requiredTrue: t('valiRequiredTrue'),
    };

    return config[validatorName];
  }
}
