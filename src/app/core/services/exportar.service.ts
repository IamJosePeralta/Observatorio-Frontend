import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ExportarService {
  private url= environment.apiUrlNet + '/Consolidado';

  constructor(private http: HttpClient) { }

  exportarPDF(nombreArchivo: string, headers: string[], rows: string[][]): Observable<Blob> {
    const params = new HttpParams().set('nombreArchivo', nombreArchivo);

    const body = {
      headers,
      rows
    };

    return this.http.post(`${this.url}/export-pdf`, body, {
      params,
      responseType: 'blob' 
    }) as Observable<Blob>;;
  }

  exportarExcel(headers: string[], rows: string[][]): Observable<Blob> {
    const body = { headers, rows };
    console.log('Exportar Excel body:', body);
    return this.http.post(`${this.url}/export-excel`, body, {
      responseType: 'blob'
    }) as Observable<Blob>;
  }

  exportarCSV(headers: string[], rows: string[][]): Observable<Blob> {
    const body = { headers, rows };

    return this.http.post(`${this.url}/export-csv`, body, {
      responseType: 'blob'
    }) as Observable<Blob>;
  }
}
