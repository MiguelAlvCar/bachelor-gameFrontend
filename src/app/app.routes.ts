import { Routes } from '@angular/router';
import { Game } from 'app/game/game';
import { Configuration } from 'app/configuration/configuration';
import { NotFound } from 'app//not-found/not-found';

export const routes: Routes = [
  { path: '', component: Configuration },
  { path: 'game/:id', component: Game },
  { path: '**', component: NotFound }
];
