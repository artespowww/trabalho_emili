import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './components/home/home';
import { Inicio } from "./components_2/inicio/inicio";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Inicio],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('meu-primeiro-app');
}
