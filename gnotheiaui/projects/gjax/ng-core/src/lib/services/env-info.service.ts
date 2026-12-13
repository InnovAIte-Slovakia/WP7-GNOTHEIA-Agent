import { IAppConfig } from '../app-config';


export interface IEnvInfo {
  ui?: any;
  bl?: any;
  buildInfo: IBuildInfo;
}

export interface IBuildInfo {
  short: string;
  full: string;
  html: string;
}


// eslint-disable-next-line @typescript-eslint/no-unused-vars
export abstract class EnvInfoService<Config extends IAppConfig = IAppConfig>  {

  public isLoaded = false;

  public abstract get buildInfo(): IBuildInfo;
  public abstract get envInfo(): IEnvInfo;

  public abstract get isLoggedIn(): boolean;

  public abstract preload(): Promise<any>;
  public abstract hasToken(token: string): boolean;

}
