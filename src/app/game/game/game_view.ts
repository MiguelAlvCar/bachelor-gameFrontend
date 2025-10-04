import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { Subject, Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { map, tap, takeUntil } from 'rxjs/operators';
import {CommonModule} from '@angular/common';
import {Router} from '@angular/router';

import { GameService } from 'services/game.service';
import { Game } from 'models/game/game';
import { MapView } from 'app/game/map/map-view';
import { InfoBar } from 'app/game/info-bar/info-bar';
import { Dialog } from 'app/share/dialog/dialog';

@Component({
  selector: 'app-game-view',
  imports: [CommonModule, MapView, InfoBar, Dialog],
  templateUrl: './game-view.html',
  styleUrl: './game-view.scss'
})
export class GameView implements OnInit, OnDestroy {
  @ViewChild(Dialog) infoComponent!: Dialog;

  private destroy$ = new Subject<void>();

  public game: Game;

  constructor(public gameService: GameService, private route: ActivatedRoute, private router: Router) {
    this.game = gameService.game

    this.gameService.hasWon$
      .pipe(
        tap(r =>{
          this.gameService.dispose();
          this.infoComponent.has_red_color = r.is_red_winner;
          this.infoComponent.show(`${r.is_red_winner ? 'Red' : 'Blue'} player won!`)
        }),
        takeUntil(this.destroy$)
      )
      .subscribe();

    this.gameService.isTide$
      .pipe(
        tap(r =>{
          this.gameService.dispose();
          this.infoComponent.has_red_color = this.gameService.isRedPlayer;
          this.infoComponent.show(`Turn number ${r.turn_number} reached. The game is tie`)
        }),
        takeUntil(this.destroy$)
      )
      .subscribe();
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

  returnToMain = () => {
    this.router.navigate(['../../'], { relativeTo: this.route });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
