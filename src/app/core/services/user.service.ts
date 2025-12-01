import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IUser, IUserDetalles } from '../models/User.model';
import { Response } from '../models/Response.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiAccount= environment.apiUrlAccount 
  constructor(private http: HttpClient) { }

  getUsuarios(): Observable<Response<IUserDetalles[]>> {
    return this.http.get<Response<IUserDetalles[]>>(this.apiAccount+'/all-users');
  }

  getUsuario(email:string): Observable<Response<IUserDetalles>>{
    return this.http.get<Response<IUserDetalles>>(`${this.apiAccount}/user-by-email?email=${email}`);
  }

  postUsuario(usuario: IUser): Observable<Response<IUserDetalles>> {
    return this.http.post<Response<IUserDetalles>>(this.apiAccount + '/register', usuario)
  }

  putUsuario(usuario: IUserDetalles, email:string): Observable<Response<IUserDetalles>> {
    return this.http.put<Response<IUserDetalles>>(this.apiAccount + `/update?email=${email}`, usuario);
  }

  putEnabledUsuario(identification:string, enabled: boolean): Observable<Response<any>> {
    const url=(`${this.apiAccount}/${identification}/status?enabled=${enabled}`);
    return this.http.put<Response<any>>(url, {});
  }

  putChangePassword(userName: string, newPassword: string, currentPassword: string): Observable<Response<any>>{
   
    const params = new HttpParams()
      .set('currentPassword', currentPassword)
      .set('newPassword', newPassword);
      return this.http.put<Response<any>>(`${this.apiAccount}/change-password/${encodeURIComponent(userName)}`, null, { params });
  }
 
}

