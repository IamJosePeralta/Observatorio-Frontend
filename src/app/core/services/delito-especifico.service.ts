import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DelitoEspecificoService {

  private apiUrl = environment.apiUrlNet + '/HechosDelictivos';
  constructor(private http: HttpClient) {

  }

  postRegister(payload: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + '/register', payload);
  }
}
