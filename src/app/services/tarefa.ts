import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TarefaService{
  private tarefas: string[] = [
    'Confirmar buffet',
    'Imprimir crachás',
    'Organizar credenciamento'
  ];

  getTarefas(): string[] {
    return this.tarefas;
  }

  adicionarTarefa(titulo: string) {
    this.tarefas.push(titulo);
  }
}