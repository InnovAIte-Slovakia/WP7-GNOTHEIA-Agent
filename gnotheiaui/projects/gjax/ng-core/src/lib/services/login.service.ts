import { Observable } from 'rxjs';

export abstract class LoginService {

  public abstract login(username, password): Observable<any>;
  public abstract logout(addRedirectParam?): void;
  public abstract ping(): void;
  public abstract redirectToLoginPage(redirectParam: boolean | string, noReload?: boolean);
  public abstract get isLoginPage(): boolean;

}
