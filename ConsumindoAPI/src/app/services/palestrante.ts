import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { catchError, of, tap } from 'rxjs';
import { Palestrante } from '../models/palestrantes';

@Injectable({
  providedIn: 'root'
})
export class PalestranteService {
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3001/api/palestrantes';

  buscarPalestrantes(termo: string = '') {
    let params = new HttpParams();

    if (termo.trim()) {
      params = params
        .set('campo', 'nome')
        .set('valor', termo.trim());
    }

    return this.http.get<Palestrante[]>(this.apiUrl, { params }).pipe(
      tap((palestrantes) => {
        console.log('Quantidade recebida:', palestrantes.length);
      }),

      catchError((erro) => {
        console.error('Erro na busca:', erro);
        return of([]);
      })
    );
  }
}