import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Uri } from '@gjax/uri';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ImportFileService {
  constructor(private http: HttpClient) { }

  public import(file, publicSvc?): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    const params = new HttpParams();
    const options = {
      params,
      reportProgress: false
    };
    return this.http.post(Uri.resolveSvcCtx(`${publicSvc ? '/public' : ''}/dms/document`), formData, options);
  }
}
