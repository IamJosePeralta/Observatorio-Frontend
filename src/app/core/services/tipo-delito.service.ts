import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Response } from '../models/Response.model'; 
import { Observable } from 'rxjs';
import { ITipoDelito, ITipologia } from '../models/Tipologia.model';

@Injectable({
  providedIn: 'root'
})
export class TipoDelitoService {

  constructor(private http:HttpClient) { }
  url = environment.apiUrlNet + '/Delito';
  urlRegister= environment.apiUrlNet + '/Delito/register';

  getTipologias(): Observable<Response<ITipologia[]>>{
    return this.http.get<Response<ITipologia[]>>(environment.apiUrlNet + '/Tipologia/get-all');
  }

  postTipoDelito(tipoDelito: ITipoDelito): Observable<Response<any>>{
      return this.http.post<Response<any>>(this.urlRegister, tipoDelito);
  } 
}
