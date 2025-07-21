import { Injectable } from '@angular/core';
import { ActionType, ADD, EDIT, LOAD, REMOVE } from 'store/action';
import { BehaviorSubject, Observable } from 'rxjs';
import { GameDto } from 'dtos/game/game-dto';
import { HttpClient } from '@angular/common/http';
import {BASE_URL} from 'services/base_url';
import { tap, map, catchError } from 'rxjs/operators';
import { Id } from 'models/share/idenfifiable';
import { MapStore as GameStore } from 'store/stores';

@Injectable({
  providedIn: 'root'
})
export class GameService {

  game$: BehaviorSubject<GameDto[]>;

  constructor(private http: HttpClient, private gameStore: GameStore) {
    this.game$  = gameStore.items$;
  }

  createGame(): Observable<Id> {
    return this.http.get<GameDto>(`${BASE_URL}game`)
      .pipe(
        tap(newGame => {
          const action = { type: ADD as ActionType, data: newGame };
          this.gameStore.dispatch(action);
        }),
        map(newMap => newMap.id!),
        catchError(err => {
          throw err;
        })
    );
  }
}
