import { Routes } from '@angular/router';
import { GameView } from 'app/game/game/game_view';
import { Configuration } from 'app/configuration/configuration';
import { NotFound } from 'app//not-found/not-found';

export const routes: Routes = [
  { path: '', component: Configuration },
  { path: 'game/:id', component: GameView },
  { path: '**', component: NotFound }
];
