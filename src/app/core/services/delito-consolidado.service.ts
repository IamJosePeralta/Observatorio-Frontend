import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IActividades, IConsolidado, ITotalanterior } from '../models/Consolidado.model';
import { Response } from '../models/Response.model';

@Injectable({
  providedIn: 'root'
})
export class DelitoConsolidadoService {

  private url = environment.apiUrlNet + '/Consolidado';
  private urlIndicadores = environment.apiUrlNet + '/Indicador/get-all';

  constructor(private http: HttpClient) {}

  createDelitoConsolidado(payload: any): Observable<any>{
    return this.http.post(this.url+'/register', payload);
  }

  getIndicadores():Observable<Response<IActividades[]>>{
    return this.http.get<Response<IActividades[]>>(this.urlIndicadores);
  }

  getDelitosConsolidados():Observable<Response<IConsolidado[]>>{
    return this.http.get<Response<IConsolidado[]>>(this.url+'/get-all');
  }

  getalltotalanioanterior(anterior: string):Observable<Response<ITotalanterior[]>>{
    return this.http.get<Response<ITotalanterior[]>>(this.url+`/get-all-totals?anio=${anterior}`);
  }

  getPartialAnioAnterior(fechaInicio: string, fechaFinal: string): Observable<Response<ITotalanterior[]>> {
    return this.http.get<Response<ITotalanterior[]>>(
      `${this.url}/get-partial-totals?fechaInicio=${encodeURIComponent(fechaInicio)}&fechaFinal=${encodeURIComponent(fechaFinal)}`
    );
  }
}
