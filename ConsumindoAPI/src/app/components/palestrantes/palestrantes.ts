import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';

import { PalestranteService } from '../../services/palestrante';
import { Palestrante } from '../../models/palestrantes';

@Component({
  selector: 'app-palestrantes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './palestrantes.html',
  styleUrl: './palestrantes.css'
})
export class Palestrantes {
  private palestranteService = inject(PalestranteService);

  termoBusca = signal('');

  private termoBusca$ = toObservable(this.termoBusca);

  palestrantes = toSignal(
    this.termoBusca$.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap((termo) => {
        return this.palestranteService.buscarPalestrantes(termo);
      })
    ),
    { initialValue: [] as Palestrante[] }
  );

  atualizarBusca(event: Event) {
    const input = event.target as HTMLInputElement;
    this.termoBusca.set(input.value);
  }
}