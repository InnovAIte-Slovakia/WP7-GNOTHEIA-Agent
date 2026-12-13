import { Observable } from 'rxjs';

export interface IEnumItem {
  code: string;
  name: string;
  [key: string]: any;
}

export abstract class EnumService {

  public abstract getEnum(enumName, opts?: any): Observable<IEnumItem[]>;
  public abstract clearCache(enumName: string, opts?: any): void;
  public abstract getEnums(enumNames: string[]): Observable<{ [key: string]: IEnumItem[] }>;

}
