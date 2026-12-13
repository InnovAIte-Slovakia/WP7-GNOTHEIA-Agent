import { Injectable, inject } from '@angular/core';
import { EnvInfoService } from '@gjax/ng-core';

@Injectable({ providedIn: 'root' })
export class UserInfoService {

  private envInfo = inject(EnvInfoService);
  public code = this.envInfo.envInfo.bl?.userInfo.code;
  public firstName = this.envInfo.envInfo.bl?.userInfo.firstName;
  public lastName = this.envInfo.envInfo.bl?.userInfo.lastName;
  public name = `${this.envInfo.envInfo.bl?.userInfo.firstName} ${this.envInfo.envInfo.bl?.userInfo.lastName}`;

}
