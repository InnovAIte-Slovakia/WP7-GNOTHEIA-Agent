// Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
import { UncamelcasePipe } from '@app/common/pipes/uncamelcase.pipe';
import { uncamelcase } from '@app/common/util/string-util';
import { environment } from '../environments/environment';

describe('application smoke', () => {
  it('exposes the service and UI context prefixes', () => {
    expect(environment.svcCtxPrefix).toBe('/gnotheia-pp/svc');
    expect(environment.uiCtxPrefix).toBe('/gnotheia-agent/ui');
  });

  it('uncamelcase splits camelCase identifiers', () => {
    expect(uncamelcase('helloWorld')).toBe('Hello World');
  });

  it('UncamelcasePipe transforms values and keeps empty values', () => {
    const pipe = new UncamelcasePipe();

    expect(pipe.transform('someValue')).toBe('Some Value');
    expect(pipe.transform('')).toBe('');
  });
});
