import { Injectable } from '@angular/core';
import { Observable, Subscription, Subject } from 'rxjs';
import { GameDto } from 'dtos/game/game-dto';
import { HttpClient } from '@angular/common/http';
import { tap, map, catchError } from 'rxjs/operators';

import {BASE_URL} from 'services/base_url';
import { Id } from 'models/share/idenfifiable';
import { RedUnitStore, BlueUnitStore } from 'store/stores';
import { Game } from 'models/game/game';
import { Unit } from 'models/game/unit';
import { Position } from 'models/share/position';
import { Field } from 'models/game/field';
import { SocketIoService } from 'api/socket-io-client';
import { UnitsEditedEvent } from 'dtos/events/units-edited-event';
import { MoveCommand } from 'dtos/message/move-command';
import { TurnChangedEvent } from 'dtos/events/turn-change-event';
import { WonEvent } from 'dtos/events/won-event';
import { TieEvent } from 'dtos/events/tie-event';
import { UnitDto } from 'dtos/game/unit/unit-dto';
import { ConfigurationDto } from 'dtos/configuration/configuration_dto';

@Injectable({ providedIn: 'root' })
export class GameService {
  _blueUnitPositions = new Map<Id, Position>();
  _redUnitPositions = new Map<Id, Position>();
  private _selectableFields: Field[] = [];

  gameId?: Id;
  game = new Game();
  selectedUnit?: Unit;
  isRedTurn: boolean = false;
  isRedPlayer?: boolean;
  hasWon$ = new Subject<WonEvent>();
  isTide$ = new Subject<TieEvent>();
  turn_number: number = 0;
  has_ai: boolean = false;
  game_value: number | null = null;

  constructor(private http: HttpClient,
    private redUnitStore: RedUnitStore,
    private blueUnitStore: BlueUnitStore,
    private socketService: SocketIoService
  ) {
    blueUnitStore.editUpdates$.subscribe(units =>{
      this.updateUnits(units, this._blueUnitPositions, false);
    });
    redUnitStore.editUpdates$.subscribe(units =>{
      this.updateUnits(units, this._redUnitPositions, true);
    });
  }

  createGame(configuration: ConfigurationDto): Observable<Id> {
    return this.http.post<GameDto>(`${BASE_URL}game`, configuration)
      .pipe(
        tap(newGame => this.initializeGame(newGame)),
        map(newGame => newGame.map.id!),
        catchError(err => {
          throw err;
        })
      );
  }

  getGame(id: number): void{
    this.http.get<GameDto>(`${BASE_URL}game/${id}`)
      .pipe(
        tap(game => this.initializeGame(game)),
        catchError(err => {
          throw err;
        })
      )
      .subscribe();
  }

  selectUnit(unit: Unit) {
    if (this.selectedUnit == unit){
      this.unselect();
      return;
    }
    this.unselect();
    this.selectedUnit = unit;
    this.selectedUnit.isSelected = true;
    this.showSelectableFields();
  }

  move(position: Position){
    if (this.selectedUnit){
      this.socketService.sendMessage<MoveCommand>("move_command", {unit_index: this.selectedUnit.id , position: position});
    }
  }

  nextTurn(){
    this.socketService.sendMessage("next_turn_command");
  }

  private updateUnits(units: UnitDto[], unitPositions: Map<Id, Position>, isRed: boolean) {
    for (const unit of units) {
      const oldPosition = unitPositions.get(unit.id!)!;
      const oldUnit = this.game.map!.fields[oldPosition[0]][oldPosition[1]].unit!;
      const newUnit = new Unit(unit, isRed);
      if (oldUnit.isSelected && this.selectedUnit == oldUnit) {
        newUnit.isSelected = oldUnit.isSelected;
        this.selectedUnit = newUnit;
      }
      this.game.map!.fields[oldPosition[0]][oldPosition[1]].unit = undefined;
      this.game.map!.fields[unit.position[0]][unit.position[1]].unit = newUnit;
      unitPositions.set(unit.id!, unit.position);
    }
  }

  private unselect(){
    while (this._selectableFields.length > 0){
      const field = this._selectableFields.pop();
      field!.isSelectable = false;
    }
    if (this.selectedUnit){
      this.selectedUnit.isSelected = false;
      this.selectedUnit = undefined;
    }
  }

  private showSelectableFields() {
    if (this.isRedTurn == this.isRedPlayer! && this.selectedUnit?.isRed == this.isRedTurn) {
      let position: Position;
      if (!this.isRedTurn) {
        position = this._blueUnitPositions.get(this.selectedUnit.id)!;
      }
      else {
        position = this._redUnitPositions.get(this.selectedUnit.id)!;
      }
      this.http.get<Position[]>(`${BASE_URL}game/${this.gameId}/possible-fields`, {
        params: { x: position[0], y: position[1] }
      })
        .pipe(
          tap(positions => {
            for (const [x, y] of positions) {
              const field = this.game.map!.fields[x][y];
              this._selectableFields.push(field);
              field.isSelectable = true;
            }
          }),
          catchError(err => {
            throw err;
          })
        )
        .subscribe();
    }
  }

  private initializeGame(game: GameDto) {
    this.turn_number = 0;
    this.game_value = 0;
    this.game.mapGame(game);

    game.blue_units.map(u => this._blueUnitPositions.set(u.id!,[u.position[0], u.position[1]]));
    game.red_units.map(u => this._redUnitPositions.set(u.id!,[u.position[0], u.position[1]]));

    this.blueUnitStore.load(game.blue_units);
    this.redUnitStore.load(game.red_units);

    this.isRedPlayer = game.is_red_player;
    this.isRedTurn = game.is_red_turn;
    this.gameId = game.map.id;
    this.has_ai = game.has_ai;

    this.socketService.connect(this.gameId!);

    this.socketService.onMessage<UnitsEditedEvent>("units_edited")
      .subscribe(respond => {
        if (respond.blue_units && respond.blue_units.length > 0) {
          this.blueUnitStore.edit(respond.blue_units);
        }
        if (respond.red_units && respond.red_units.length > 0) {
          this.redUnitStore.edit(respond.red_units);
        }
      });

    this.socketService.onMessage<TurnChangedEvent>("turn_changed")
      .subscribe(respond => {
        if (this.isRedTurn != respond.is_red_turn){
          while (this._selectableFields.length > 0){
            const field = this._selectableFields.pop();
            field!.isSelectable = false;
          }
        }
        this.isRedTurn = respond.is_red_turn;
        this.turn_number = respond.turn_number;
        this.game_value = respond.game_value;
        this.showSelectableFields();
      });

    this.socketService.onMessage<WonEvent>("won")
      .subscribe(respond =>{
        this.hasWon$.next(respond);
      });

    this.socketService.onMessage<TieEvent>("tie")
      .subscribe(respond =>{
        this.isTide$.next(respond);
      });
  }

  dispose() {
    this.socketService.disconnect();
  }
}
