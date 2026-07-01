import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CadastroUsuario } from './components/cadastro-usuario/cadastro-usuario';
import { Experiencia } from './components/experiencia/experiencia';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CadastroUsuario, Experiencia],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('formulario-contato');
}
