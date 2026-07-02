import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { catchError, map, of, tap } from 'rxjs';
import { Palestrante } from '../models/palestrantes';

@Injectable({
  providedIn: 'root'
})
export class PalestranteService {
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3001/api/palestrantes';

  buscarPalestrantes() {
    return this.http.get<Palestrante[]>(this.apiUrl).pipe(
      tap((palestrantes) => {
        console.log('Quantidade recebida da API:', palestrantes.length);
      }),

      map((palestrantes) => {
        return palestrantes.filter(
          (palestrante) => palestrante.empresa === 'Nubank'
        );
      }),

      catchError((erro) => {
        console.error('Erro ao buscar palestrantes:', erro);
        return of([]);
      })
    );
  }
}