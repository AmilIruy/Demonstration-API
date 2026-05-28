import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/layout/header/header';
import { NavComponent } from './components/layout/nav/nav';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, NavComponent],
  template: `
    <app-header></app-header>
    <app-nav></app-nav>
    <main class="container">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .container { width: 100%; max-width: 1808px; margin: 2rem auto; padding: 0 1rem; }
  `]
})
export class AppComponent {}
