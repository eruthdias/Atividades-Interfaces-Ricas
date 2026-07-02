import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Palestrante } from '../models/palestrantes';

@Injectable({
  providedIn: 'root'
})
export class PalestranteService {
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3001/api/palestrantes';

  buscarPalestrantes() {
    return this.http.get<Palestrante[]>(this.apiUrl);
  }
}