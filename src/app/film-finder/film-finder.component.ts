import { Component } from '@angular/core';
import { FilmService } from '../services/film.service';
import { Film } from '../models/film.model';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-film-finder',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './film-finder.component.html',
  styleUrls: ['./film-finder.component.scss']
})
export class FilmFinderComponent {
  searchTerm = this.filmService.searchTerm;
  minScore = this.filmService.minScore;
  filteredFilms = this.filmService.filteredFilms;

  constructor(public filmService: FilmService) {}

  updateSearch(term: string): void {
    this.searchTerm.set(term);
  }

  updateScore(score: number): void {
    this.minScore.set(score);
  }
}
