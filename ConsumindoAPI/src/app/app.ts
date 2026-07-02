import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Palestrantes } from './components/palestrantes/palestrantes';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Palestrantes],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}