import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { senhaForte } from '../../validators/senha-forte';
import { senhasIguais } from '../../validators/senhas-iguais';
import { cpfValidator } from '../../validators/validar-cpf';

@Component({
  selector: 'app-cadastro-usuario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cadastro-usuario.html',
  styleUrl: './cadastro-usuario.css'
})
export class CadastroUsuario {
  private fb = inject(FormBuilder);

  perfis = ['Aluno', 'Professor', 'Administrador'];

  form = this.fb.group(
    {
      nomeCompleto: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
      cpf: ['', [Validators.required, cpfValidator]],
      email: ['', [Validators.required, Validators.email]],
      dataNascimento: ['', Validators.required],
      senha: ['', [Validators.required, Validators.minLength(8), senhaForte]],
      confirmarSenha: ['', Validators.required],
      perfil: ['', Validators.required]
    },
    { validators: senhasIguais }
  );

  get nomeCompleto() {
    return this.form.get('nomeCompleto');
  }

  get cpf() {
    return this.form.get('cpf');
  }

  get email() {
    return this.form.get('email');
  }

  get dataNascimento() {
    return this.form.get('dataNascimento');
  }

  get senha() {
    return this.form.get('senha');
  }

  get confirmarSenha() {
    return this.form.get('confirmarSenha');
  }

  get perfil() {
    return this.form.get('perfil');
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Formulário válido:', this.form.value);
      this.form.reset();
    } else {
      console.log('Formulário inválido');
      this.form.markAllAsTouched();
    }
  }
}