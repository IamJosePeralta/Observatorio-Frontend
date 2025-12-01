import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Response } from '../models/Response.model';
import { IFuente } from '../models/Fuente.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FuenteService {

  constructor(private http: HttpClient) { }
  url = environment.apiUrlNet + '/Fuente';

  getAll(){
    return this.http.get<Response<IFuente[]>>(this.url+'/get-all');
  }

  postFuente(fuenteDto: IFuente): Observable<Response<any>>{
    return this.http.post<Response<any>>(this.url+'/register', fuenteDto);
  } 
}
