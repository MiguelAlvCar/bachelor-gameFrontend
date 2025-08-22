import { Component, OnInit, OnDestroy } from '@angular/core';
import { GameService } from 'services/game.service';
import { Observable, Subject } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { filter, map, tap, mergeMap, takeUntil } from 'rxjs/operators';
import {CommonModule} from '@angular/common';
import { Game } from 'models/game/game';
import { Map } from 'models/game/map';
import { UnitDto } from 'dtos/game/unit/unit-dto';
import { MapView } from 'app/game/map/map-view';

@Component({
  selector: 'app-game-view',
  imports: [CommonModule, MapView],
  templateUrl: './game-view.html',
  styleUrl: './game-view.scss'
})
export class GameView implements OnInit, OnDestroy {

  private destroy$ = new Subject<void>();

  public game: Game;

  constructor(private gameService: GameService, private route: ActivatedRoute) {
    this.game = gameService.game
  }

  ngOnInit() {

    this.route.params
      .pipe(
        map(params => params['id']),
        tap(id => {
          if (this.gameService.gameId !== Number(id)){
            this.gameService.getGame(id);
          }
        }),
        takeUntil(this.destroy$)
      )
      .subscribe();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
