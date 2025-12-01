import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Response } from '../models/Response.model';
import { Observable } from 'rxjs';
import {  VariableDelitoDto } from '../models/VariableDelito.model';

@Injectable({
  providedIn: 'root'
})
export class VariablesDelitoService {

  constructor(private http : HttpClient) { }
  url = environment.apiUrlNet + '/Variables';

  getAllVariablesDelito(): Observable<Response<VariableDelitoDto[]>> {
    return this.http.get<Response<VariableDelitoDto[]>>(`${this.url}/get-all`);
  }

  getVariablesByCrime(delito: string): Observable<any> {
    const params = new HttpParams().set('delito', delito);
    return this.http.get(`${this.url}/get-by-crime`, { params });
  }

  
  postVariableDelito(variableDelito: any): Observable<Response<VariableDelitoDto>>{
    return this.http.post<Response<VariableDelitoDto>>(this.url + '/register', variableDelito);
  }

  putVariableDelito (variable:string, delito: string): Observable<any>{
    const params = new HttpParams()
      .set('delito', delito)
      .set('variable', variable);

    return this.http.put(`${this.url}/add-crime`, {}, { params });
  }
}
