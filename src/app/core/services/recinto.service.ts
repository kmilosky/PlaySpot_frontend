import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Recinto } from '../../shared/interfaces/recinto.interface';

@Injectable({
  providedIn: 'root'
})
export class RecintoService {
  private apiUrl = 'http://localhost:3000/api/recintos'

  constructor(private http: HttpClient) { }

  getRecintos(): Observable<Recinto[]> {
    return this.http.get<Recinto[]>(this.apiUrl);
  }

  getRecintoById(id: number): Observable<Recinto> {
    return this.http.get<Recinto>(`${this.apiUrl}/${id}`);
  }
}
