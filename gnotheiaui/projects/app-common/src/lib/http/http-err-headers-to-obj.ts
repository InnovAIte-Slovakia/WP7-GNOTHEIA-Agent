import { HeadersToObjFn } from '@gjax/ng-core';

export const headersToObj: HeadersToObjFn = (headers, isResponse) => {
  if (!isResponse) {
    return {
      traceparent: headers.get('traceparent'),
      // 'x-b3-traceid': headers.get('x-b3-traceid'),
      // 'x-b3-spanid': headers.get('x-b3-spanid'),
    };
  }

  // we have same headers in request, but they are added outside of angular, so they are not availible
  // BL reflects them in response
  return {

  };
};
