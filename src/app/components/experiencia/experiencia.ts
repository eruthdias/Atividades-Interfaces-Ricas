import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-experiencia',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './experiencia.html',
  styleUrl: './experiencia.css'
})
export class Experiencia {
  private fb = inject(FormBuilder);

  form = this.fb.group({
    empresa: ['', Validators.required],
    experiencias: this.fb.array([
      this.criarExperiencia()
    ])
  });

  get empresa() {
    return this.form.get('empresa');
  }

  get experiencias() {
    return this.form.get('experiencias') as FormArray;
  }

  criarExperiencia() {
    return this.fb.group({
      empresa: ['', Validators.required],
      cargo: ['', Validators.required],
      anoInicio: ['', [Validators.required, Validators.min(1990)]],
      anoFim: ['']
    });
  }

  adicionarExperiencia() {
    this.experiencias.push(this.criarExperiencia());
  }

  removerExperiencia(index: number) {
    this.experiencias.removeAt(index);
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Currículo válido:', this.form.value);
      this.form.reset();
      this.experiencias.clear();
      this.adicionarExperiencia();
    } else {
      console.log('Formulário inválido');
      this.form.markAllAsTouched();
    }
  }
}