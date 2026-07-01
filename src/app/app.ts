import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Tarefas } from './components/tarefas/tarefas';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Tarefas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}