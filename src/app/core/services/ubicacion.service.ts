import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { IComuna } from '../models/Comuna.model';
import { Response } from '../models/Response.model';

@Injectable({
  providedIn: 'root'
})
export class UbicacionService {

  constructor(private http: HttpClient) { }
  url = environment.apiUrlNet + '/Comuna';

  getall(): Observable<Response<IComuna[]>> {
    return this.http.get<Response<IComuna[]>>(this.url + '/get-all');
  }
}
