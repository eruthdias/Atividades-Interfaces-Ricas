import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TarefaService } from '../../services/tarefa';

@Component({
  selector: 'app-tarefas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tarefas.html',
  styleUrl: './tarefas.css'
})
export class Tarefas implements OnInit {
  private fb = inject(FormBuilder);
  private tarefaService = inject(TarefaService);
  private destroyRef = inject(DestroyRef);

  tarefas: string[] = [];

  tarefaForm = this.fb.group({
    titulo: ['', Validators.required]
  });

  ngOnInit() {
    this.tarefas = this.tarefaService.getTarefas();

    this.destroyRef.onDestroy(() => {
      console.log('TarefasComponent foi destruído.');
    });
  }

  salvarTarefa() {
    if (this.tarefaForm.invalid) {
      this.tarefaForm.markAllAsTouched();
      return;
    }

    const titulo = this.tarefaForm.value.titulo!;

    this.tarefaService.adicionarTarefa(titulo);

    this.tarefas = this.tarefaService.getTarefas();

    this.tarefaForm.reset();
  }

  get titulo() {
    return this.tarefaForm.get('titulo');
  }
}