import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { NO_JSON_SCHEMA_VALIDATION } from '../http';

@Injectable({ providedIn: 'root' })
export class DownloadService {

  private http = inject(HttpClient);

  public saveFile(fileName, data, type = 'text/plain') {
    // https://stackoverflow.com/questions/3665115/create-a-file-in-memory-for-user-to-download-not-through-server
    const blob = new Blob([data], { type });

    this.saveBlob(fileName, blob);
  }

  public saveBlob(fileName, blob) {
    // https://stackoverflow.com/questions/3665115/create-a-file-in-memory-for-user-to-download-not-through-server

    const navigator = window.navigator as any;
    if (navigator.msSaveOrOpenBlob) {
      navigator.msSaveBlob(blob, fileName);
    } else {
      const elem = window.document.createElement('a');
      elem.href = window.URL.createObjectURL(blob);
      elem.download = fileName;
      document.body.appendChild(elem);
      elem.click();
      document.body.removeChild(elem);
    }
  }

  public async saveFileFromUrl(url: string, method = 'get', data?: any) {
    // this works when http calls need authentification so we cannot download file directly for example in the new tab
    let response: HttpResponse<Blob>;
    if (method === 'post') {
      response = await firstValueFrom(this.http.post(url, data, {
        observe: 'response',
        responseType: 'blob',
        context: new HttpContext().set(NO_JSON_SCHEMA_VALIDATION, true)
      }));
    } else {
      response = await firstValueFrom(this.http.get(url, {
        observe: 'response',
        responseType: 'blob',
        context: new HttpContext().set(NO_JSON_SCHEMA_VALIDATION, true)
      }));
    }
    const contentType = response.headers.get('content-type');
    const fileName = DownloadService.parseFileName(response.headers.get('content-disposition')) || 'download';
    this.saveFile(fileName, response.body, contentType);
  }

  /**
   * Extracts file name from the Content-Disposition header (RFC 6266 / RFC 5987).
   * Supports `filename*=UTF-8''...` (preferred), `filename="..."` (with escaped chars) and unquoted `filename=...`,
   * regardless of parameter position or presence of disposition type.
   * Returns null when no file name can be resolved.
   * Modified by AI Kilo Code 7.5.6-gratex-018, used model google/claude-sonnet-5-5
   */
  public static parseFileName(contentDisposition: string | null | undefined): string | null {
    if (!contentDisposition) {
      return null;
    }

    // matches parameters: name=token | name="quoted string" (with backslash escapes)
    const paramRegex = /(?:^|;)\s*([^\s=;]+)\s*=\s*("(?:[^"\\]|\\.)*"|[^;]*)/g;
    let plain: string | null = null;
    let extended: string | null = null;
    let match: RegExpExecArray | null;

    while ((match = paramRegex.exec(contentDisposition)) !== null) {
      const name = match[1].toLowerCase();
      let value = match[2].trim();
      if (name === 'filename*') {
        // charset'language'percent-encoded-value
        const ext = value.match(/^([^']*)'[^']*'(.*)$/);
        if (ext) {
          extended = DownloadService.decodeExtValue(ext[2], ext[1]);
        }
      } else if (name === 'filename') {
        if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
          value = value.slice(1, -1).replace(/\\(.)/g, '$1');
        }
        plain = value;
      }
    }

    return (extended || plain || '').trim() || null;
  }

  private static decodeExtValue(value: string, charset: string): string | null {
    try {
      if (!charset || /^utf-?8$/i.test(charset)) {
        return decodeURIComponent(value);
      }
      // other charsets (e.g. ISO-8859-1): decode percent-encoded bytes via TextDecoder
      const bytes = value.replace(/%([0-9a-f]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
      return new TextDecoder(charset).decode(Uint8Array.from(bytes, (c) => c.charCodeAt(0)));
    } catch {
      return null;
    }
  }
}
