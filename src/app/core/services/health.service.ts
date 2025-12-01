import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HealthService {
  private url= environment.apiUrlNet +'/health'

  constructor(private http: HttpClient) { }

  checkBackend(): Observable<boolean>{
    return this.http.get(this.url).pipe(
      map(()=> true),
      catchError(()=>of(false))
    )
  }
}
