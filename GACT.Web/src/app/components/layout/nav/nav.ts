import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav>
        <ul>
            <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Início</a></li>
            <li><a routerLink="/courses" routerLinkActive="active">Cursos</a></li>
            <li><a routerLink="/rooms" routerLinkActive="active">Salas</a></li>
            <li><a routerLink="/students" routerLinkActive="active">Alunos</a></li>
            <li><a routerLink="/scheduling" routerLinkActive="active">Agendamentos</a></li>
        </ul>
    </nav>
  `,
  styles: [`
    nav { background: #0c81c4; padding: 0.5rem; box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.301); position: relative; }
    nav ul { list-style: none; display: flex; flex-wrap: wrap; gap: 1.5rem; width: 100%; max-width: 1808px; margin: 0 auto; padding: 0 0.5rem; justify-content: center; }
    nav a { color: white; text-decoration: none; padding: 0.5rem; transition: all 0.1s; border-radius: 4px; position: relative; font-size: 0.9rem; white-space: nowrap; display: block; }
    nav a:hover { background-color: rgba(6, 81, 121, 0.26); }
    nav a.active::after, nav a:hover::after { content: ''; position: absolute; bottom: -5px; left: 0; width: 100%; height: 3px; background-color: #90bf21; border-radius: 2px; }
  `]
})
export class NavComponent {}
