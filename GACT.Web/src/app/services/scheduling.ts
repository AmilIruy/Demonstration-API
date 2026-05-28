import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Scheduling } from '../models/app.models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SchedulingService {
  private apiUrl = `${environment.apiUrl}/schedulings`;

  constructor(private http: HttpClient) { }

  getSchedulings(): Observable<Scheduling[]> {
    return this.http.get<Scheduling[]>(this.apiUrl);
  }

  getScheduling(id: number): Observable<Scheduling> {
    return this.http.get<Scheduling>(`${this.apiUrl}/${id}`);
  }

  createScheduling(scheduling: Scheduling): Observable<Scheduling> {
    return this.http.post<Scheduling>(this.apiUrl, scheduling);
  }

  updateScheduling(id: number, scheduling: Scheduling): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, scheduling);
  }

  deleteScheduling(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
