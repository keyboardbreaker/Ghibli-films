import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FilmFinderComponent } from './film-finder/film-finder.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FilmFinderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'ghibli-catologue';
}
