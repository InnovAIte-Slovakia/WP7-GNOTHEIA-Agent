export interface IBlEnvInfo {
  buildInfo: string;
  tokens: string[];
  userInfo: IUserInfo;
}

export interface IUiEnvInfo {
  barColor: string;
}

export interface IUserInfo {
  code: string;
  login: string;
  name: string;
  roles: string[];
}
