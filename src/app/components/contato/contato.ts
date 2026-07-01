import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contato',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contato.html',
  styleUrl: './contato.css'
})
export class ContatoComponent {
  contato = {
    nome: '',
    email: '',
    assunto: '',
    mensagem: ''
  };

  enviar(form: NgForm) {
    if (form.invalid) {
      return;
    }

    console.log('Dados do formulário:', this.contato);

    form.resetForm();
  }
}