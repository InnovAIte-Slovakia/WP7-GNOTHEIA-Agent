import { ExtraModuleInjector } from '@gjax/ng-core';
import { PhoneService } from '../services/phone.service';

let _phoneService: PhoneService;
const phoneService = () => {
  if (!_phoneService) {
    _phoneService = ExtraModuleInjector.get<PhoneService>(PhoneService);
  }
  return _phoneService;
};

export function formatPhoneNumber(value: string) {
  return phoneService().isValid(value) ? phoneService().format(value) : (value || '');
}
