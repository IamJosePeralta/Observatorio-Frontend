import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Response } from '../models/Response.model';
import { HttpClient } from '@angular/common/http';
import { IDetalleInforme, IInforme } from '../models/Informe.model';
import { catchError, Observable, of, timeout } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InformesService {

  private UrlInformes=environment.apiUrlNet + '/Informe';

  constructor(private http:HttpClient) { }
 
  getInformes():Observable<Response<IDetalleInforme[]>>{
    return this.http.get<Response<IDetalleInforme[]>>(this.UrlInformes+ '/get-all');
  }

  postinformes(informeDto: IInforme, archivo: File):Observable<Response<IDetalleInforme[]>>{
    const formData =new FormData();
    formData.append('archivo', archivo, archivo.name);
    console.log('FormData:', formData);

    return this.http.post<Response<IDetalleInforme[]>>(`${this.UrlInformes}/upload?nombre=${informeDto.nombre}&descripcion=${informeDto.descripcion}`,formData);
  }

  publicarInforme(IdInforme: number, publicado:boolean): Observable<Response<IDetalleInforme[]>>{
    const url=(`${this.UrlInformes}/${IdInforme}/publicar?publicar=${publicado}`);
    return this.http.put<Response<IDetalleInforme[]>>(url, {});
  }

  getInformesPublicados():Observable<Response<IDetalleInforme[]>>{
    return this.http.get<Response<IDetalleInforme[]>>(this.UrlInformes + '/publicados').pipe(
      timeout(3000),
      catchError(()=> of({succeeded: false,
        message: 'Backend no disponible',
        errors: ['Timeout o backend caído'],
        data: []} as Response<IDetalleInforme[]>))
    );
  }
}
