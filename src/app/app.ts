import { Component, signal } from '@angular/core';
import { RouterLinkWithHref, RouterOutlet } from '@angular/router';
import { Login } from '../login/login';
import { Resourse } from '../resourse/resourse';
import { Skills } from '../skills/skills';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLinkWithHref,Resourse,Skills],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('learn-Angular');
}
    
