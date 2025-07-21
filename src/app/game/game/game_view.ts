import { Component } from '@angular/core';
import { GameService } from 'services/game.service';
import { Observable } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { filter, map, mergeMap } from 'rxjs/operators';
import {CommonModule} from '@angular/common';
import { FieldView } from "../field/field-view";
import { Game } from 'models/game/game';

@Component({
  selector: 'app-game-view',
  imports: [CommonModule, FieldView],
  templateUrl: './game-view.html',
  styleUrl: './game-view.scss'
})
export class GameView {
  game$?: Observable<Game>;

  constructor(private mapService: GameService, private route: ActivatedRoute) { }

  ngOnInit() {
    this.game$ = this.route.params
      .pipe(
        map(params => params['id']),
        filter(id => id !== undefined),
        mergeMap(id => this.mapService.game$
          .pipe(
            map(games => new Game(games.find(updatedGame => updatedGame.id == id)!)))));
  }
}
