import { Injectable, signal, WritableSignal, computed, Signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Film } from '../models/film.model';

@Injectable({ providedIn: 'root' })
export class FilmService {
  private apiUrl = 'https://ghibliapi.vercel.app/films';

  allFilms: WritableSignal<Film[]> = signal([]);
  searchTerm: WritableSignal<string> = signal('');
  minScore: WritableSignal<number> = signal(0);

  filteredFilms: Signal<Film[]> = computed(() => {
    const films = this.allFilms();
    const term = this.searchTerm().toLowerCase();
    const score = this.minScore();

    return films.filter(film =>
      film.title.toLowerCase().includes(term) &&
      Number(film.rt_score) >= score
    );
  });

  constructor(private http: HttpClient) {
    this.fetchFilms();
  }

  private fetchFilms(): void {
    this.http.get<Film[]>(this.apiUrl).subscribe(films => this.allFilms.set(films));
  }
}
