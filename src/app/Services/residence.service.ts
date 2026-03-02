import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Residence } from '../models/residence.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ResidenceService {

  private apiUrl = 'http://localhost:3000/residences';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Residence[]> {
    return this.http.get<Residence[]>(this.apiUrl);
  }

  getById(id: number): Observable<Residence> {
    return this.http.get<Residence>(`${this.apiUrl}/${id}`);
  }

  create(res: Residence): Observable<any> {
    return this.http.post(this.apiUrl, res);
  }

  update(id: number, res: Residence): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, res);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
