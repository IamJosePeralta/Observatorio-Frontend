import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FiltrosService {
  private url = environment.apiUrlNet + '/HechosDelictivos/filter'
  constructor(private http: HttpClient) { }

  getHechosDelictivosFilter(filtros:any): Observable<any>{
    return this.http.post<{ data: any[] }>(this.url,filtros);
  }

  
}
