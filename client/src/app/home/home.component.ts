import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GAMES } from '../games.data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  readonly games = GAMES.map((game) => ({ ...game, best: readBest(game.bestKey) }));
}

function readBest(key: string): string {
  try {
    const best = parseInt(localStorage.getItem(key) ?? '', 10);
    return best > 0 ? String(best).padStart(3, '0') : '---';
  } catch {
    return '---'; // storage blocked: the hub must still open
  }
}
